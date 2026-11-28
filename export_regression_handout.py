"""One-page printable handout of the regression results, for Prof. Nelson's
11/12 check-in - the tables from the "Price Elasticity" deck slide, usable
standalone without the deck.

Run: python export_regression_handout.py
Reads: data/survey/regression_results.json
Writes: presentation/Regression_Results_Handout.pdf
"""

from __future__ import annotations

import json
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

DATA_DIR = Path(__file__).parent / "data" / "survey"
OUT = Path(__file__).parent / "presentation" / "Regression_Results_Handout.pdf"

BROWN = colors.HexColor("#4A2C1E")
ACCENT = colors.HexColor("#D96A2B")
LIGHT = colors.HexColor("#FBF5EE")
DARK = colors.HexColor("#2B1B12")

NAME_LABELS = {
    "Intercept": "Intercept",
    "price": "Price ($)",
    "is_dining_plan_yes": "Dining plan = Yes",
    "is_undergrad": "Undergrad",
    "is_female": "Female",
}


def sig_stars(p: float) -> str:
    if p < 0.001:
        return "***"
    if p < 0.01:
        return "**"
    if p < 0.05:
        return "*"
    return ""


def fmt_p(p: float) -> str:
    return "<0.001" if p < 0.001 else f"{p:.3f}"


def build_table(product: str, reg: dict) -> Table:
    header = ["Variable", "Coef.", "Std. Err.", "p-value", "95% CI"]
    rows = [header]
    for key, label in NAME_LABELS.items():
        c = reg["coefficients"][key]
        rows.append(
            [
                label,
                f"{c['coef']:.3f}{sig_stars(c['p_value'])}",
                f"{c['std_err']:.3f}",
                fmt_p(c["p_value"]),
                f"[{c['ci_low']:.3f}, {c['ci_high']:.3f}]",
            ]
        )

    col_widths = [1.55 * inch, 0.75 * inch, 0.8 * inch, 0.75 * inch, 1.55 * inch]
    t = Table(rows, colWidths=col_widths, hAlign="LEFT")
    style = [
        ("BACKGROUND", (0, 0), (-1, 0), BROWN if product == "Hot Coffee" else colors.HexColor("#1E6B52")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("ALIGN", (1, 0), (-1, -1), "CENTER"),
        ("ALIGN", (0, 0), (0, -1), "LEFT"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#E6D9C8")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT]),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    t.setStyle(TableStyle(style))
    return t


def main() -> None:
    regression = json.loads((DATA_DIR / "regression_results.json").read_text())
    coffee = regression["Hot Coffee"]
    latte = regression["Iced Latte"]

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("TitleBig", parent=styles["Title"], fontSize=18, textColor=DARK, spaceAfter=2, fontName="Helvetica-Bold")
    subtitle_style = ParagraphStyle("Subtitle", parent=styles["Normal"], fontSize=10, textColor=ACCENT, spaceAfter=10, fontName="Helvetica-Oblique")
    h2_style = ParagraphStyle("H2", parent=styles["Heading2"], fontSize=12, textColor=DARK, spaceBefore=10, spaceAfter=4, fontName="Helvetica-Bold")
    body_style = ParagraphStyle("Body", parent=styles["Normal"], fontSize=9.5, textColor=DARK, leading=13)
    note_style = ParagraphStyle("Note", parent=styles["Normal"], fontSize=8, textColor=colors.HexColor("#8A5A3B"), fontName="Helvetica-Oblique", leading=11)

    doc = SimpleDocTemplate(
        str(OUT), pagesize=letter,
        leftMargin=0.65 * inch, rightMargin=0.65 * inch, topMargin=0.6 * inch, bottomMargin=0.5 * inch,
    )

    story = []
    story.append(Paragraph("Dunkin' Campus Pricing — Regression Results", title_style))
    story.append(Paragraph(
        "MKT465 Capstone &middot; 11/12 Check-In &middot; purchase probability ≈ price + segment dummies, respondent-clustered standard errors",
        subtitle_style,
    ))
    story.append(Paragraph(
        f"<b>Model:</b> probability ~ price + is_dining_plan_yes + is_undergrad + is_female, fit separately per product &middot; "
        f"n={coffee['n_obs']} per product ({coffee['n_clusters']} respondents &times; 3 tested prices) &middot; "
        f"standard errors clustered by respondent (each respondent's 3 observations per product aren't independent)",
        body_style,
    ))
    story.append(Spacer(1, 4))

    story.append(Paragraph(f"Hot Coffee  (R&sup2; = {coffee['r_squared']:.3f})", h2_style))
    story.append(build_table("Hot Coffee", coffee))

    story.append(Paragraph(f"Iced Latte  (R&sup2; = {latte['r_squared']:.3f})", h2_style))
    story.append(build_table("Iced Latte", latte))

    story.append(Spacer(1, 10))
    story.append(Paragraph("Reading the results", h2_style))
    coffee_price = coffee["coefficients"]["price"]
    latte_price = latte["coefficients"]["price"]
    coffee_dp = coffee["coefficients"]["is_dining_plan_yes"]
    latte_dp = latte["coefficients"]["is_dining_plan_yes"]
    coffee_ug = coffee["coefficients"]["is_undergrad"]
    latte_ug = latte["coefficients"]["is_undergrad"]
    story.append(Paragraph(
        f"<b>Price elasticity:</b> every $0.10 price increase is associated with a "
        f"{abs(coffee_price['coef'] * 0.10) * 100:.1f}-point drop in purchase probability for hot coffee and a "
        f"{abs(latte_price['coef'] * 0.10) * 100:.1f}-point drop for iced latte (both p&lt;0.001) — "
        "hot coffee demand is more price-sensitive per dollar.",
        body_style,
    ))
    story.append(Paragraph(
        f"<b>Dining-plan status</b> is an independent predictor even after controlling for everything else "
        f"(latte p={latte_dp['p_value']:.3f}, coffee p={coffee_dp['p_value']:.3f}, marginal).",
        body_style,
    ))
    story.append(Paragraph(
        f"<b>Confound found:</b> the undergrad dummy loses all significance once dining-plan status is in the "
        f"model (coffee p={coffee_ug['p_value']:.3f}, latte p={latte_ug['p_value']:.3f}) — the descriptive "
        "“undergrads buy more” finding is mostly explained by undergrads being more likely to hold a "
        "dining plan, not an independent class-year effect.",
        body_style,
    ))

    story.append(Spacer(1, 10))
    story.append(Paragraph(
        "*** p&lt;0.001  ** p&lt;0.01  * p&lt;0.05. Dependent variable: 1–5 purchase-likelihood response "
        "converted to probability via a weighting scheme examined in Jamieson &amp; Bass (1989), <i>Journal of "
        "Marketing Research</i> 26(3): 336–345. Full methodology, significance tests, and segment detail in "
        "Dunkin_Pricing_Analysis_Detailed.pptx.",
        note_style,
    ))

    doc.build(story)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
