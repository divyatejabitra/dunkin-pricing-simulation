// A standalone "pre-read" companion to Dunkin_Pricing_Analysis.pptx - same
// recommendation-first structure as the live final-presentation deck (9
// main slides), but each slide carries full paragraph explanations so it
// stands on its own without a presenter narrating. The data-cleaning and
// probability-transformation detail that the final-presentation guidelines
// say doesn't need to be discussed live is kept here as a two-slide
// Appendix, so nothing is lost - it's just no longer in the main flow.

const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const { applyTheme } = require("/Users/tejavu/.claude/skills/synced/cff63fa9-035b-44ee-9687-36011ea8f34c_6cee6839-b02c-4c77-95cf-b9dcdb16d253/pptx/scripts/apply_theme.js");

const D = JSON.parse(fs.readFileSync(path.join(__dirname, "deck_data.json"), "utf8"));

const THEME = {
  name: "Dunkin Pricing Detailed",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "2B1B12",
    lt1: "FFFFFF",
    dk2: "4A2C1E",
    lt2: "FBF5EE",
    accent1: "D96A2B",
    accent2: "8A5A3B",
    accent3: "1E6B52",
    accent4: "C98A3B",
    accent5: "7A4A2D",
    accent6: "2B1B12",
    hlink: "D96A2B",
    folHlink: "8A5A3B",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

pres.defineSlideMaster({
  title: "TITLE",
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.6, fontSize: 38, bold: true, color: C.background1, fontFace: THEME.headFontFace, align: "left" }, text: "" } },
    { placeholder: { options: { name: "subtitle", type: "body", x: 0.8, y: 3.95, w: 11.0, h: 1.3, fontSize: 16, color: THEME.colors.accent1, fontFace: THEME.bodyFontFace, align: "left" }, text: "" } },
    { text: { options: { x: 0.8, y: 6.7, w: 11.7, h: 0.4, fontSize: 11, color: THEME.colors.accent4, fontFace: THEME.bodyFontFace }, text: "MKT465 Capstone  •  Simon Business School, University of Rochester  •  Detailed companion document" } },
  ],
});

pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: THEME.colors.lt2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 12.1, h: 0.65, fontSize: 25, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, align: "left" }, text: "" } },
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 0.95, w: 12.1, h: 0.35, fontSize: 12.5, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.7, y: 7.12, fontFace: THEME.bodyFontFace, fontSize: 10, color: THEME.colors.accent2 },
});

function addContentSlide(title, kicker, sectionTitle) {
  const slide = pres.addSlide({ masterName: "CONTENT", sectionTitle: sectionTitle || "Findings" });
  slide.addText(title, { placeholder: "title" });
  if (kicker) slide.addText(kicker, { placeholder: "kicker" });
  return slide;
}

function money(x) { return "$" + x.toFixed(2); }
function pct(x) { return Math.round(x * 1000) / 10 + "%"; }
function styledTable(rows, headerColor) {
  return rows.map((r, i) => r.map((cell) => ({
    text: cell,
    options: {
      bold: i === 0,
      color: i === 0 ? "FFFFFF" : THEME.colors.dk2,
      fill: i === 0 ? { color: headerColor || THEME.colors.accent2 } : (i % 2 === 0 ? { color: "FBF5EE" } : { color: "FFFFFF" }),
      align: "center", fontSize: 11.5, valign: "middle",
    },
  })));
}

// Full-width explanatory paragraph block (the core difference from the summary deck)
function addExplanation(slide, paragraphs, opts) {
  const x = opts.x, y = opts.y, w = opts.w, h = opts.h;
  const runs = [];
  paragraphs.forEach((p, i) => {
    if (typeof p === "string") {
      runs.push({ text: p, options: { color: THEME.colors.dk2, breakLine: true } });
    } else {
      runs.push({ text: p.text, options: Object.assign({ color: THEME.colors.dk2, breakLine: true }, p.options || {}) });
    }
    if (i < paragraphs.length - 1) runs.push({ text: "", options: { breakLine: true } });
  });
  slide.addText(runs, { x, y, w, h, fontSize: opts.fontSize || 13, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.18, valign: "top" });
}

// ---------- Slide 1: Title ----------
pres.addSection({ title: "Title" });
{
  const slide = pres.addSlide({ masterName: "TITLE", sectionTitle: "Title" });
  slide.addText("Dunkin' at River Campus", { placeholder: "title" });
  slide.addText(
    `Launch pricing recommendation — detailed companion document, n=${D.cleaning.n_core} core survey respondents. This version expands the final-presentation deck into full written explanations, meant to be read on its own; the data-cleaning and probability-transformation methodology is kept in a two-slide Appendix rather than the main flow, matching how the live talk is structured.`,
    { placeholder: "subtitle" }
  );
}

// ---------- Slide 2: Executive summary (detailed) ----------
pres.addSection({ title: "Recommendation" });
{
  const slide = addContentSlide("The Recommendation, Up Front", "Backed by significance testing, a regression model, and a live campus benchmark", "Recommendation");

  const recs = [
    { product: "Large Hot Coffee (20oz)", price: "$3.49" },
    { product: "Large Iced Latte (32oz)", price: "$5.59" },
  ];
  recs.forEach((r, i) => {
    const x = 0.6 + i * 3.05;
    slide.addShape("roundRect", { x, y: 1.3, w: 2.85, h: 1.5, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
    slide.addText(r.product, { x: x + 0.2, y: 1.43, w: 2.5, h: 0.4, fontSize: 11.5, bold: true, color: THEME.colors.dk1, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
    slide.addText(r.price, { x: x + 0.2, y: 1.82, w: 2.0, h: 0.75, fontSize: 30, bold: true, color: THEME.colors.accent1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  });

  addExplanation(slide, [
    { text: "This document recommends $3.49 for the large hot coffee and $5.59 for the large iced latte. Three findings, each developed fully later in this document, carry that recommendation, and we state them up front here so the evidence that follows reads as support for a stated position rather than a slow build toward an unstated one.", options: {} },
    { text: "First, demand falls with price, decisively: both products show statistically significant drops in purchase likelihood at every tested price step (Friedman p<0.0001 for both). This isn't a hunch from eyeballing averages — the significance-testing slide works through exactly what test was used and why.", options: {} },
    { text: "Second, dining-plan status — not class year — is who's really willing to pay. A regression model that controls for price, dining-plan status, undergrad/grad status, and gender simultaneously shows the \"undergrads buy more\" pattern from the raw descriptive data disappears once dining-plan status is held constant. It was a proxy effect, not an independent one, which meaningfully changes the price-discrimination recommendation at the end of this document.", options: {} },
    { text: "Third, a real campus comparable exists. Stony Brook University already operates a campus Dunkin' with working Dining Dollars integration, priced near our high end rather than the low end our own survey's revenue index points toward. We treat that as a deliberate tension to resolve, not an inconvenience to ignore — which is exactly why the recommended price sits in the middle of our tested range rather than at either extreme.", options: {} },
  ], { x: 6.6, y: 1.3, w: 6.1, h: 5.9, fontSize: 12.5 });

  slide.addShape("roundRect", { x: 0.6, y: 3.05, w: 5.3, h: 2.15, rectRadius: 0.07, fill: { color: THEME.colors.dk1 } });
  slide.addText("Why not the survey's lowest tested price", { x: 0.85, y: 3.22, w: 4.8, h: 0.4, fontSize: 12.5, bold: true, color: THEME.colors.accent4, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    "The survey's own revenue index is highest at the floor of what we tested — but we never bracketed a true peak, and a live comparable campus store prices well above that floor. Splitting the difference is a judgment call, defended in full on the recommended-price slide.",
    { x: 0.85, y: 3.65, w: 4.8, h: 1.45, fontSize: 12, color: "F5E9DA", fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 }
  );
}

// ---------- Slide 3: Demand curves, both products (detailed) ----------
pres.addSection({ title: "Findings" });
{
  const slide = addContentSlide("Purchase Probability Falls With Price — Both Products", "Core sample, n=" + D.cleaning.n_core + " • 1–5 likelihood converted to probability via Jamieson & Bass (1989) — full method in Appendix B", "Findings");

  function demandPanel(x, w, productKey, label, color) {
    const overall = D[productKey].overall;
    const chartData = [{ name: "Avg. purchase probability (%)", labels: overall.map((r) => money(r.price)), values: overall.map((r) => Math.round(r.mean_probability * 1000) / 10) }];
    slide.addChart("bar", chartData, {
      x, y: 1.35, w, h: 2.5,
      showTitle: true, title: label, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1, titleFontSize: 12,
      showValue: true, dataLabelFontSize: 11, dataLabelColor: THEME.colors.dk1, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"',
      chartColors: [color], showLegend: false,
      catAxisLabelColor: THEME.colors.dk2, catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 11,
      valAxisHidden: true, valAxisMinVal: 0, catGridLine: { style: "none" }, valGridLine: { style: "none" }, barGapWidthPct: 45,
    });
    const rows = [["Price", "Mean (1–5)", "Prob.", "Rev idx"]];
    overall.forEach((r) => rows.push([money(r.price), r.mean_1to5.toFixed(2), pct(r.mean_probability), r.revenue_index.toFixed(2)]));
    slide.addTable(styledTable(rows, color), { x, y: 4.0, w, h: 1.4, colW: [w * 0.25, w * 0.28, w * 0.23, w * 0.24], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
    return overall;
  }

  const coffeeOverall = demandPanel(0.6, 5.85, "hot_coffee", "Hot Coffee (20oz)", THEME.colors.accent2);
  const latteOverall = demandPanel(6.85, 5.85, "iced_latte", "Iced Latte (32oz)", THEME.colors.accent3);

  const c0 = coffeeOverall[0], c2 = coffeeOverall[2];
  const l0 = latteOverall[0], l2 = latteOverall[2];
  addExplanation(slide, [
    { text: `Both charts show a steady, monotonic demand curve: coffee's mean stated likelihood (1–5 scale) drops from ${c0.mean_1to5.toFixed(2)} to ${c2.mean_1to5.toFixed(2)}, and latte's from ${l0.mean_1to5.toFixed(2)} to ${l2.mean_1to5.toFixed(2)}, as price rises — no inconsistent kinks, itself a sign the cleaning step worked.`, options: {} },
    { text: `Converted probability roughly halves across the tested range for both products — ${pct(c0.mean_probability)} to ${pct(c2.mean_probability)} for coffee, ${pct(l0.mean_probability)} to ${pct(l2.mean_probability)} for latte. The conversion follows a practitioner weighting scheme from a real pricing-research paper, detailed fully in Appendix B. The revenue index (price × converted probability) is highest at the lowest tested price for both products here — the next slide covers what that does and doesn't prove.`, options: {} },
  ], { x: 0.6, y: 5.5, w: 12.1, h: 1.6, fontSize: 10.5 });
}

// ---------- Slide 4: Segment story - dining plan (detailed) ----------
{
  const slide = addContentSlide("Who's Actually Willing to Pay: Dining-Plan Status", "Segment comparison — purchase probability by price, both products", "Findings");

  function segPanel(x, w, productKey, label, colors) {
    const seg = D[productKey].by_dining_plan;
    const names = ["Yes", "No"];
    const prices = seg[names[0]].map((r) => money(r.price));
    const chartData = names.map((name) => ({ name: "Dining plan: " + name, labels: prices, values: seg[name].map((r) => Math.round(r.mean_probability * 1000) / 10) }));
    slide.addChart("bar", chartData, {
      x, y: 1.35, w, h: 3.0, barDir: "col",
      showTitle: true, title: label, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1, titleFontSize: 12,
      showValue: true, dataLabelFontSize: 10, dataLabelColor: THEME.colors.dk1, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"',
      chartColors: colors, showLegend: true, legendPos: "b", legendColor: THEME.colors.dk2, legendFontSize: 10.5,
      catAxisLabelColor: THEME.colors.dk2, catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 11,
      valAxisHidden: true, valAxisMinVal: 0, catGridLine: { style: "none" }, valGridLine: { style: "none" }, barGapWidthPct: 35,
    });
    return seg;
  }

  const coffeeSeg = segPanel(0.6, 5.85, "hot_coffee", "Hot Coffee", [THEME.colors.accent1, THEME.colors.dk2]);
  const latteSeg = segPanel(6.85, 5.85, "iced_latte", "Iced Latte", [THEME.colors.accent3, THEME.colors.dk2]);

  const cYes = coffeeSeg.Yes[0], cNo = coffeeSeg.No[0];
  const lYes = latteSeg.Yes[0], lNo = latteSeg.No[0];
  addExplanation(slide, [
    { text: "This segment compares respondents with a University meal plan or Dining Dollars (\"Yes\") against those without (\"No\") — a standing question since the 9/24 competitive-landscape phase, where Starbucks, Peet's, and Connections Café were all confirmed to already accept Dining Dollars, making payment parity a real risk for a Dunkin' that doesn't integrate.", options: {} },
    { text: `At the lowest tested price, dining-plan holders show ${pct(cYes.mean_probability)} (coffee) / ${pct(lYes.mean_probability)} (latte) purchase probability vs. ${pct(cNo.mean_probability)} / ${pct(lNo.mean_probability)} for non-holders — a gap holding in the same direction at all three prices, both products. This matters for the price-discrimination recommendation later: the segment MORE willing to buy at every price is the one to charge more, not less.`, options: {} },
    { text: "An earlier cut also compared undergrad/grad students, since a similar gap shows up there. We don't chart it here: the regression on the next slide shows that gap is mostly undergrads being more likely to hold a dining plan, not an independent class-year effect — so showing it separately would overstate the evidence.", options: { bold: true, color: THEME.colors.dk1 } },
  ], { x: 0.6, y: 4.5, w: 12.1, h: 2.0, fontSize: 10.5 });

  function gapAt(seg, i) { return Math.round((seg.Yes[i].mean_probability - seg.No[i].mean_probability) * 1000) / 10; }
  const coffeeGapLow = Math.round(gapAt(coffeeSeg, 0)), coffeeGapHigh = Math.round(gapAt(coffeeSeg, 2));
  const latteGapLow = Math.round(gapAt(latteSeg, 0)), latteGapHigh = Math.round(gapAt(latteSeg, 2));

  slide.addShape("roundRect", { x: 0.6, y: 6.55, w: 12.1, h: 0.75, rectRadius: 0.06, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
  slide.addText("At a glance: ", { x: 0.85, y: 6.55, w: 1.5, h: 0.75, fontSize: 12, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0, valign: "middle" });
  slide.addText(
    `the gap narrows as price rises — coffee from ${coffeeGapLow} to ${coffeeGapHigh} points, latte from ${latteGapLow} to ${latteGapHigh} points — meaning dining-plan status matters most for winning the sale at the entry price point, less so at the top of the tested range.`,
    { x: 2.3, y: 6.55, w: 10.2, h: 0.75, fontSize: 12, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, valign: "middle", lineSpacingMultiple: 1.1 }
  );
}

// ---------- Slide 5: revenue-maximizing (detailed) ----------
{
  const slide = addContentSlide("Where Revenue Peaks in the Tested Range", "Price × converted probability, for every segment and both products", "Findings");

  const coffeeRows = [["Price", "Prob.", "Rev idx"]].concat(D.hot_coffee.overall.map((r) => [money(r.price), pct(r.mean_probability), r.revenue_index.toFixed(2)]));
  const latteRows = [["Price", "Prob.", "Rev idx"]].concat(D.iced_latte.overall.map((r) => [money(r.price), pct(r.mean_probability), r.revenue_index.toFixed(2)]));
  slide.addText("Hot Coffee", { x: 0.6, y: 1.45, w: 2.9, h: 0.3, fontSize: 13, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(coffeeRows, THEME.colors.accent2), { x: 0.6, y: 1.78, w: 2.9, h: 1.6, colW: [0.97, 0.97, 0.96], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
  slide.addText("Iced Latte", { x: 0.6, y: 3.55, w: 2.9, h: 0.3, fontSize: 13, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(latteRows, THEME.colors.accent3), { x: 0.6, y: 3.88, w: 2.9, h: 1.6, colW: [0.97, 0.97, 0.96], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });

  addExplanation(slide, [
    { text: "For every segment examined and both products, the revenue index (price × converted average purchase probability) is highest at the LOWEST price tested and falls at every step up from there. In plain terms: within the range we tested, demand is elastic enough that cutting price gains more in volume than it loses in per-unit revenue, every time.", options: {} },
    { text: "That is a real, consistent finding — but it is important not to over-claim what it proves. We tested three prices per product, all fairly close together (40 cents apart for coffee, 60 cents apart for latte). Revenue falling steadily across all three tested points tells us the true revenue-maximizing price is AT OR BELOW our lowest tested point ($3.29 for coffee, $5.29 for latte). It does NOT tell us that $3.29 or $5.29 IS the true optimum — we never bracketed a peak, because we never tested anything lower. A price of $2.99, for instance, might generate even more revenue; this design simply can't see that.", options: {} },
    { text: "This finding sits in real tension with the real-world benchmark later in this document, which is exactly why we present both rather than picking the number the survey alone would suggest.", options: { bold: true, color: THEME.colors.dk1 } },
  ], { x: 3.8, y: 1.45, w: 8.9, h: 5.1, fontSize: 13.5 });
}

// ---------- Slide 6: Statistical validation, significance + regression combined (detailed) ----------
{
  const slide = addContentSlide("Statistical Validation: Real Signal, Real Driver", "Friedman significance tests + a price-elasticity regression model", "Findings");

  const coffeeFp = D.significance["Hot Coffee"].price_points;
  const latteFp = D.significance["Iced Latte"].price_points;

  slide.addShape("roundRect", { x: 0.6, y: 1.3, w: 12.1, h: 0.9, rectRadius: 0.06, fill: { color: THEME.colors.dk1 } });
  slide.addText(
    [
      { text: "Both demand curves are statistically rock-solid: ", options: { bold: true, color: THEME.colors.accent4 } },
      { text: `Hot Coffee (χ²=${coffeeFp.friedman_chi2}, p<0.0001) and Iced Latte (χ²=${latteFp.friedman_chi2}, p<0.0001) — every pairwise price comparison significant after Bonferroni correction, for both products.`, options: { color: "F5E9DA" } },
    ],
    { x: 0.9, y: 1.47, w: 11.5, h: 0.6, fontSize: 12.5, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 }
  );

  function regRow(coef) {
    const sig = coef.p_value < 0.001 ? "***" : coef.p_value < 0.01 ? "**" : coef.p_value < 0.05 ? "*" : "";
    return [coef.coef.toFixed(3) + sig, coef.p_value < 0.001 ? "<.001" : coef.p_value.toFixed(3)];
  }
  const coffeeReg = D.regression["Hot Coffee"].coefficients;
  const latteReg = D.regression["Iced Latte"].coefficients;
  const rows = [["Variable", "Coffee", "p", "Latte", "p"]];
  const names = [["price", "Price ($)"], ["is_dining_plan_yes", "Dining plan"], ["is_undergrad", "Undergrad"], ["is_female", "Female"]];
  names.forEach(([key, label]) => {
    const c = regRow(coffeeReg[key]);
    const l = regRow(latteReg[key]);
    rows.push([label, c[0], c[1], l[0], l[1]]);
  });
  slide.addTable(styledTable(rows), { x: 0.6, y: 2.45, w: 6.9, h: 1.9, colW: [2.1, 1.4, 0.95, 1.4, 1.05], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
  slide.addText("*** p<0.001  ** p<0.01  * p<0.05       n=630 (210 × 3 prices), clustered by respondent", { x: 0.6, y: 4.42, w: 6.9, h: 0.35, fontSize: 10, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });

  addExplanation(slide, [
    { text: "A real finding needs more than \"the means look different\" — it needs a test confirming that difference isn't sampling noise. Since each respondent rated all 3 prices per product, we ran a Friedman test (the non-parametric repeated-measures equivalent) across the three prices, then pairwise Wilcoxon signed-rank tests, Bonferroni-corrected.", options: {} },
    { text: "The regression goes further, estimating price elasticity directly rather than comparing three discrete points, with price plus dummy variables for dining-plan, undergrad, and gender status, fit separately per product. Each of the 210 respondents contributes 3 non-independent observations per product, so standard errors are clustered by respondent to avoid overstating significance.", options: {} },
    { text: "Headline: every $0.10 price increase costs about 4.1 points of purchase probability for coffee, 2.6 points for latte (both p<0.001) — coffee demand is more price-sensitive per dollar.", options: {} },
    { text: "Confound found: once dining-plan status is in the model, the undergrad effect vanishes (p=0.93 coffee, p=0.30 latte) — the earlier \"undergrads buy more\" pattern is largely undergrads having more dining plans, not an independent class-year effect. This is the finding behind the choice, on the previous slide, to show only the dining-plan segment rather than both.", options: { bold: true, color: THEME.colors.dk1 } },
  ], { x: 7.8, y: 2.45, w: 4.9, h: 4.6, fontSize: 11 });
}

// ---------- Slide 7: Stony Brook (detailed) ----------
pres.addSection({ title: "Recommendation" });
{
  const slide = addContentSlide("Real-World Benchmark: Stony Brook Campus", "A live, operating campus Dunkin' with working Dining Dollars integration", "Recommendation");

  slide.addShape("roundRect", { x: 0.6, y: 1.45, w: 3.4, h: 1.5, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
  slide.addText("Large Hot Coffee (20oz)", { x: 0.85, y: 1.6, w: 2.9, h: 0.35, fontSize: 12, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
  slide.addText(money(D.stony_brook.hot_coffee_large_20oz), { x: 0.85, y: 1.95, w: 2.0, h: 0.8, fontSize: 32, bold: true, color: THEME.colors.accent2, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });

  addExplanation(slide, [
    { text: "The survey data points toward pricing at the low end of the tested range. Before accepting that at face value, we sought an existence proof: is there a real, operating campus Dunkin' location with working Dining Dollars integration, and if so, what does it actually charge? We visited Stony Brook University's campus Dunkin' Express and confirmed the live menu board in person.", options: {} },
    { text: `Stony Brook's Large (20oz) Hot Coffee — the same size tested in our survey — is priced at ${money(D.stony_brook.hot_coffee_large_20oz)}. That sits almost exactly at the HIGH end of our tested range ($3.69), not the low end our survey's revenue curve points toward. This is a genuine tension worth sitting with rather than smoothing over.`, options: {} },
    { text: "The board does not list a plain \"Iced Latte\" at all — the closest comparable items are Iced Chai Latte and Cold Brew, both Large at $5.49. Neither is a true match for a plain iced latte (different base ingredients, different flavor profile), so we present this as a directional reference point for the latte category rather than a direct comparison.", options: {} },
    { text: "Why this isn't a contradiction: stated purchase intent in a hypothetical survey is a well-documented over/understater of real behavior (the same limitation noted in Appendix B). A real store offers convenience, brand presence, and — crucially — working Dining Dollars integration, which may make real demand meaningfully less price-elastic than an isolated survey captures. Separately, Dining Dollars integration itself is now operationally proven, not hypothetical: Stony Brook directly answers the payment-parity risk this team flagged back in the competitive-landscape phase, where Starbucks, Peet's, and Connections Café were found to already accept Dining Dollars on River Campus.", options: {} },
  ], { x: 4.3, y: 1.45, w: 8.4, h: 5.3, fontSize: 13 });
}

// ---------- Slide 8: recommendation (detailed) ----------
{
  const slide = addContentSlide("Recommended Launch Price", "Balancing the survey's revenue signal against the real-world benchmark", "Recommendation");

  const recs = [
    { product: "Large Hot Coffee (20oz)", price: "$3.49" },
    { product: "Large Iced Latte (32oz)", price: "$5.59" },
  ];
  recs.forEach((r, i) => {
    const x = 0.6 + i * 3.1;
    slide.addShape("roundRect", { x, y: 1.45, w: 2.9, h: 1.5, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
    slide.addText(r.product, { x: x + 0.2, y: 1.58, w: 2.5, h: 0.35, fontSize: 11.5, bold: true, color: THEME.colors.dk1, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
    slide.addText(r.price, { x: x + 0.2, y: 1.95, w: 2.0, h: 0.75, fontSize: 32, bold: true, color: THEME.colors.accent1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  });

  addExplanation(slide, [
    { text: "We recommend $3.49 for the large hot coffee and $5.59 for the large iced latte — the MIDDLE of each tested range, not the floor the survey's revenue index alone points toward.", options: { bold: true, color: THEME.colors.dk1 } },
    { text: "The case for the middle rather than the floor rests on three points. First, the survey's revenue signal is directionally real but imprecise: as explained on the revenue-peak slide, we never bracketed a true interior maximum, so treating $3.29/$5.29 as a proven-optimal price overstates what the data actually shows — it only shows that revenue is better at the low end of what we tested, not that the low end is the true peak.", options: {} },
    { text: "Second, the middle price point still captures most of the volume advantage of pricing low relative to the top of the range, while preserving real margin versus the floor — and it lands within a range a real, operating comparable (Stony Brook) already serves profitably, which the survey data alone has no way to validate.", options: {} },
    { text: "Third, and most importantly: this is a volume-versus-margin judgment call informed by imperfect survey data, not a statistically certain optimum. We would revisit this recommendation with real sales data after a soft launch — exactly the same caveat the original survey design flagged for the Gabor-Granger method in general, that stated purchase intent is directional, not a precise forecast.", options: {} },
  ], { x: 6.9, y: 1.45, w: 5.8, h: 5.3, fontSize: 13 });
}

// ---------- Slide 9: price discrimination (detailed) ----------
{
  const slide = addContentSlide("Price Discrimination: What the Segments Argue For", "Dining-plan status — not class year — is the segment that really buys MORE at every price", "Recommendation");

  const latteRev = D.revenue_maximizing.filter((r) => r.product === "Iced Latte" && (r.segment === "dining_plan" || r.segment === "student_status"));
  const rows = [["Segment", "Prob. @ lowest price", "Rev idx"]];
  latteRev.forEach((r) => rows.push([r.segment_value, pct(r.mean_probability), r.revenue_index.toFixed(2)]));
  slide.addText("Iced latte, revenue index by segment", { x: 0.6, y: 1.45, w: 5.0, h: 0.3, fontSize: 12.5, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(rows, THEME.colors.accent3), { x: 0.6, y: 1.78, w: 5.0, h: 2.1, colW: [1.8, 1.8, 1.4], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });

  addExplanation(slide, [
    { text: "Standard price-discrimination theory says: charge more to the segment with higher willingness to pay, and discount the segment that's actually price-sensitive. Our segment data lets us apply that logic directly rather than guessing at it.", options: {} },
    { text: "The counterintuitive finding: dining-plan holders are not the price-shy segment — they are the segment MOST willing to buy, at every price point tested, for both products, and the regression on the statistical-validation slide confirms this holds even after controlling for everything else. Undergraduates look the same way in the raw descriptive numbers, but the regression showed that's mostly a confound: undergrads disproportionately have dining plans, and once dining-plan status is held constant, class year on its own adds no significant effect. A blanket \"student discount\" would therefore discount the customers who are already most willing to purchase at full price, leaving revenue on the table rather than capturing it.", options: {} },
    { text: "What we'd recommend instead: prioritize Dining Dollars integration operationally — proven feasible at Stony Brook — over a price discount for that segment. Integration converts an already-high-willingness group into actual purchases by removing payment friction, not by cutting price, which is a strictly better lever when the segment was never price-resistant to begin with. If the team wants to run a promotion at all, standard price-discrimination logic points it at non-dining-plan holders specifically — the segment the regression shows is genuinely more price-resistant — rather than at undergrads as a class, since that distinction didn't hold up once properly controlled for.", options: {} },
  ], { x: 5.9, y: 1.45, w: 6.8, h: 5.1, fontSize: 13.5 });
}

// ---------- Appendix A: Data cleaning (detailed, moved out of main flow) ----------
pres.addSection({ title: "Appendix" });
{
  const slide = addContentSlide("Appendix A: Data Cleaning & Methodology", "How 324 raw responses became a " + D.cleaning.n_core + "-person core analysis sample", "Appendix");

  const cards = [
    { n: D.cleaning.n_raw, label: "Raw pooled responses", color: THEME.colors.dk2 },
    { n: "−" + D.cleaning.n_flatlined, label: "Flat-lined", color: THEME.colors.accent1 },
    { n: "−" + D.cleaning.n_severe_nonmono, label: "Severe reversal", color: THEME.colors.accent1 },
    { n: D.cleaning.n_core, label: "Core clean sample", color: THEME.colors.accent3 },
  ];
  const cardW = 2.7, gap = 0.2, startX = 0.6, y = 1.45, cardH = 1.15;
  cards.forEach((c, i) => {
    const x = startX + i * (cardW + gap);
    slide.addShape("roundRect", { x, y, w: cardW, h: cardH, rectRadius: 0.07, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
    slide.addText(String(c.n), { x, y: y + 0.08, w: cardW, h: 0.6, align: "center", fontSize: 24, bold: true, color: c.color, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
    slide.addText(c.label, { x: x + 0.1, y: y + 0.68, w: cardW - 0.2, h: 0.4, align: "center", fontSize: 10.5, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
  });

  addExplanation(slide, [
    { text: "This analysis started from 324 pooled survey responses collected across every team in the course. Before any price-sensitivity analysis could be trusted, we screened for two specific, well-defined data-quality problems rather than discarding respondents on a vague \"this looks off\" basis.", options: {} },
    { text: "Straight-lining (62 respondents excluded): these respondents gave the exact same 1–5 rating to all six price questions, spanning two different products (hot coffee and iced latte) at three price points each. A respondent genuinely weighing price should show some variation across six distinct questions covering two different beverages — one number six times in a row is the textbook signature of clicking through without reading.", options: {} },
    { text: "Economically irrational reversals (13 respondents excluded): these respondents had stated purchase likelihood INCREASE by two or more points on the 5-point scale as price rose — e.g. \"unlikely\" at $3.49 but \"very likely\" at $3.69 for the same product. Gabor-Granger methodology assumes demand is non-increasing in price; a jump this large signals the respondent wasn't tracking which price went with which question. We deliberately kept smaller, single-point reversals (29 additional respondents) — a one-point wobble between prices 30 cents apart is plausible scale noise, not inattention, and excluding it would discard real signal along with noise.", options: {} },
    { text: "Two further decisions were made for reasons other than response quality. Exact duplicate rows (46, likely from merging team spreadsheets) were kept rather than deduplicated, per team direction — treated as real pooled responses. And the 52 respondents who identified as \"Not affiliated with the University of Rochester\" were kept but moved into a separate comparison segment rather than pooled with the core sample or dropped: the client decision is about River Campus demand specifically, so blending in off-campus respondents would dilute the signal that matters, while their responses remain real data worth a side-by-side look.", options: {} },
  ], { x: 0.6, y: 2.85, w: 12.1, h: 4.3, fontSize: 12.5 });
}

// ---------- Appendix B: Probability transformation (detailed, moved out of main flow) ----------
{
  const slide = addContentSlide("Appendix B: From a 1–5 Scale to a Purchase Probability", "Translating stated likelihood into an expected-purchase rate, the way market researchers do", "Appendix");

  const rows = [["Response", "Meaning", "Probability"], ["5", "Very likely", "75%"], ["4", "Likely", "25%"], ["3", "Neutral", "10%"], ["2", "Unlikely", "5%"], ["1", "Very unlikely", "2%"]];
  const tableRows = rows.map((r, i) => r.map((cell) => ({ text: cell, options: { bold: i === 0, color: i === 0 ? "FFFFFF" : THEME.colors.dk2, fill: i === 0 ? { color: THEME.colors.accent2 } : (i % 2 === 0 ? { color: "FBF5EE" } : { color: "FFFFFF" }), align: "center", fontSize: 12, valign: "middle" } })));
  slide.addTable(tableRows, { x: 8.9, y: 1.45, w: 3.8, h: 2.4, colW: [1.1, 1.7, 1.0], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });

  addExplanation(slide, [
    { text: "A 1–5 Likert scale is useful for comparing relative demand across price points, but it doesn't directly answer the business question: what share of customers would actually buy at a given price? To bridge that gap, each response needs converting into an estimated purchase probability.", options: {} },
    { text: "We did not invent our own conversion scale. We used a weighting scheme examined in Jamieson, L.F. and Bass, F.M. (1989), \"Adjusting Stated Intention Measures to Predict Trial Purchase of New Products: A Comparison of Models and Methods,\" Journal of Marketing Research 26(3): 336–345 — a foundational paper on exactly this problem. Among the schemes the paper examined, one assigns 75% to the top box (\"Very likely\"), 25% to the second box, and sharply discounted probabilities further down (10%, 5%, 2%), shown in the table at right. Note the top box does NOT convert to 100% — this reflects a well-documented finding that survey respondents systematically overstate real purchase intent, especially at the scale's top.", options: {} },
    { text: "An honest limitation, drawn directly from the same paper: when Jamieson and Bass tested fixed weighting schemes like this one against actual trial-purchase data, the schemes carried real error, with average absolute error commonly reported in the 10–17 percentage point range — their own contribution was a more sophisticated probabilistic model that outperformed these simpler schemes. We use the simpler, citable weighting scheme here because our purpose is comparing price points and segments to EACH OTHER — a relative ranking — rather than forecasting precise real-world revenue, where the added complexity of their full model would matter more.", options: {} },
  ], { x: 0.6, y: 1.45, w: 8.0, h: 5.3, fontSize: 13 });
}

(async () => {
  const outPath = path.join(__dirname, "Dunkin_Pricing_Analysis_Detailed.pptx");
  await pres.writeFile({ fileName: outPath });
  await applyTheme(outPath, THEME);
  console.log("Wrote", outPath);
})();
