const pptxgen = require("pptxgenjs");
const fs = require("fs");
const path = require("path");
const { applyTheme } = require("/Users/tejavu/.claude/skills/synced/cff63fa9-035b-44ee-9687-36011ea8f34c_6cee6839-b02c-4c77-95cf-b9dcdb16d253/pptx/scripts/apply_theme.js");

const D = JSON.parse(fs.readFileSync(path.join(__dirname, "deck_data.json"), "utf8"));

const THEME = {
  name: "Dunkin Pricing",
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
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;

// ---------- layouts ----------

// Title layout (dark)
pres.defineSlideMaster({
  title: "TITLE",
  background: { color: THEME.colors.dk1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.3, w: 11.7, h: 1.6, fontSize: 40, bold: true, color: C.background1, fontFace: THEME.headFontFace, align: "left" }, text: "" } },
    { placeholder: { options: { name: "subtitle", type: "body", x: 0.8, y: 3.95, w: 11.7, h: 0.6, fontSize: 18, color: THEME.colors.accent1, fontFace: THEME.bodyFontFace, align: "left" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 4.65, w: 11.7, h: 0.45, fontSize: 13, color: THEME.colors.accent4, fontFace: THEME.bodyFontFace, align: "left" }, text: "" } },
    { text: { options: { x: 0.8, y: 6.7, w: 11.7, h: 0.4, fontSize: 11, color: THEME.colors.accent4, fontFace: THEME.bodyFontFace }, text: "MKT465 Capstone  •  Simon Business School, University of Rochester" } },
  ],
});

// Content layout (light) - title + freeform body
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: THEME.colors.lt2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.4, w: 12.1, h: 0.75, fontSize: 28, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, align: "left" }, text: "" } },
    { placeholder: { options: { name: "kicker", type: "body", x: 0.6, y: 1.08, w: 12.1, h: 0.4, fontSize: 13, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.7, y: 7.12, fontFace: THEME.bodyFontFace, fontSize: 10, color: THEME.colors.accent2 },
});

function addContentSlide(title, kicker, sectionTitle) {
  const slide = pres.addSlide({ masterName: "CONTENT", sectionTitle: sectionTitle || "Findings" });
  slide.addText(title, { placeholder: "title" });
  if (kicker) slide.addText(kicker, { placeholder: "kicker" });
  return slide;
}

function pct(x) { return Math.round(x * 1000) / 10 + "%"; }
function money(x) { return "$" + x.toFixed(2); }
function styledTable(rows, headerColor) {
  return rows.map((r, i) => r.map((cell) => ({
    text: cell,
    options: {
      bold: i === 0,
      color: i === 0 ? "FFFFFF" : THEME.colors.dk2,
      fill: i === 0 ? { color: headerColor || THEME.colors.accent2 } : (i % 2 === 0 ? { color: "FBF5EE" } : { color: "FFFFFF" }),
      align: "center", fontSize: 12.5, valign: "middle",
    },
  })));
}

// ---------- Slide 1: Title ----------
pres.addSection({ title: "Title" });
{
  const slide = pres.addSlide({ masterName: "TITLE", sectionTitle: "Title" });
  slide.addText("Dunkin' at River Campus", { placeholder: "title" });
  slide.addText("Launch pricing recommendation for hot coffee & iced latte", { placeholder: "subtitle" });
  slide.addText("Based on n=" + D.cleaning.n_core + " core survey respondents (River Campus, quality-filtered)", { placeholder: "body" });
}

// ---------- Slide 2: Executive summary ----------
pres.addSection({ title: "Recommendation" });
{
  const slide = addContentSlide("The Recommendation, Up Front", "Backed by significance testing, a regression model, and a live campus benchmark", "Recommendation");

  const recs = [
    { product: "Large Hot Coffee (20oz)", price: "$3.49" },
    { product: "Large Iced Latte (32oz)", price: "$5.59" },
  ];
  const cardW = 3.6, y = 1.65, h = 1.75;
  recs.forEach((r, i) => {
    const x = 0.6 + i * (cardW + 0.3);
    slide.addShape("roundRect", { x, y, w: cardW, h, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 }, shadow: { type: "outer", color: "2B1B12", opacity: 0.12, blur: 6, offset: 2, angle: 90 } });
    slide.addText(r.product, { x: x + 0.25, y: y + 0.15, w: cardW - 0.5, h: 0.5, fontSize: 13, bold: true, color: THEME.colors.dk1, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
    slide.addText(r.price, { x: x + 0.25, y: y + 0.6, w: cardW - 0.5, h: 1.0, fontSize: 40, bold: true, color: THEME.colors.accent1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  });

  slide.addShape("roundRect", { x: 8.1, y: 1.65, w: 4.65, h: 1.75, rectRadius: 0.08, fill: { color: THEME.colors.dk1 } });
  slide.addText("Why this, not the survey's lowest tested price", { x: 8.35, y: 1.8, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: THEME.colors.accent4, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    "The survey's own revenue signal points lower, but a live, operating campus Dunkin' (Stony Brook) prices near our high end — we split the difference deliberately.",
    { x: 8.35, y: 2.2, w: 4.2, h: 1.1, fontSize: 11.5, color: "F5E9DA", fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 }
  );

  slide.addText("Three findings carry this recommendation", { x: 0.6, y: 3.7, w: 12.1, h: 0.4, fontSize: 15, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  const bullets = [
    { text: "Demand falls with price, decisively: ", options: { bold: true, color: THEME.colors.dk1 } },
    { text: "both products show statistically significant drops in purchase likelihood at every tested price step (Friedman p<0.0001).", options: { color: THEME.colors.dk2, breakLine: true } },
    { text: "Dining-plan status — not class year — is who's really willing to pay: ", options: { bold: true, color: THEME.colors.dk1 } },
    { text: "a regression model shows the \"undergrads buy more\" pattern disappears once dining-plan status is controlled for; it was a proxy effect.", options: { color: THEME.colors.dk2, breakLine: true } },
    { text: "A real campus comparable exists: ", options: { bold: true, color: THEME.colors.dk1 } },
    { text: "Stony Brook already runs a Dunkin' with working Dining Dollars integration near our high end, de-risking that price level operationally.", options: { color: THEME.colors.dk2 } },
  ];
  slide.addText(bullets, { x: 0.6, y: 4.15, w: 12.1, h: 2.4, fontSize: 13, isTextBox: true, margin: 0, paraSpaceAfter: 8, bullet: { indent: 18 }, lineSpacingMultiple: 1.05 });
}

// ---------- Slide 3: Demand curves, both products ----------
pres.addSection({ title: "Findings" });
{
  const slide = addContentSlide("Purchase Probability Falls With Price — Both Products", "Core sample, n=" + D.cleaning.n_core + " • 1–5 likelihood converted to probability via a weighting scheme examined in Jamieson & Bass (1989)", "Findings");

  function demandPanel(x, w, productKey, label, color) {
    const overall = D[productKey].overall;
    const chartData = [{
      name: "Avg. purchase probability (%)",
      labels: overall.map((r) => money(r.price)),
      values: overall.map((r) => Math.round(r.mean_probability * 1000) / 10),
    }];
    slide.addChart("bar", chartData, {
      x, y: 1.6, w, h: 3.1,
      showTitle: true, title: label, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1, titleFontSize: 13,
      showValue: true, dataLabelFontSize: 12, dataLabelColor: THEME.colors.dk1, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"',
      chartColors: [color],
      showLegend: false,
      catAxisLabelColor: THEME.colors.dk2, catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 12,
      valAxisHidden: true, valAxisMinVal: 0,
      catGridLine: { style: "none" }, valGridLine: { style: "none" },
      barGapWidthPct: 45,
    });

    const rows = [["Price", "Mean (1–5)", "Probability"]];
    overall.forEach((r) => rows.push([money(r.price), r.mean_1to5.toFixed(2), pct(r.mean_probability)]));
    slide.addTable(styledTable(rows, color), { x, y: 4.85, w, h: 1.5, colW: [w / 3, w / 3, w / 3], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
  }

  demandPanel(0.6, 5.85, "hot_coffee", "Hot Coffee (20oz)", THEME.colors.accent2);
  demandPanel(6.85, 5.85, "iced_latte", "Iced Latte (32oz)", THEME.colors.accent3);

  slide.addText(
    "A fixed weighting scheme like this one carries known error against observed purchase behavior (commonly 10–17 points, per the same research) — used here to compare price points consistently, not to forecast exact revenue.",
    { x: 0.6, y: 6.5, w: 12.1, h: 0.6, fontSize: 10.5, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.1 }
  );
}

// ---------- Slide 4: Segment story - dining plan ----------
{
  const slide = addContentSlide("Who's Actually Willing to Pay: Dining-Plan Status", "Segment comparison — purchase probability by price, both products", "Findings");

  function segPanel(x, w, productKey, label, colors) {
    const seg = D[productKey].by_dining_plan;
    const names = ["Yes", "No"];
    const prices = seg[names[0]].map((r) => money(r.price));
    const chartData = names.map((name) => ({
      name: "Dining plan: " + name,
      labels: prices,
      values: seg[name].map((r) => Math.round(r.mean_probability * 1000) / 10),
    }));
    slide.addChart("bar", chartData, {
      x, y: 1.6, w, h: 4.1,
      barDir: "col",
      showTitle: true, title: label, titleFontFace: "+mn-lt", titleColor: THEME.colors.dk1, titleFontSize: 13,
      showValue: true, dataLabelFontSize: 10.5, dataLabelColor: THEME.colors.dk1, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"',
      chartColors: colors,
      showLegend: true, legendPos: "b", legendColor: THEME.colors.dk2, legendFontSize: 11,
      catAxisLabelColor: THEME.colors.dk2, catAxisLabelFontFace: "+mn-lt", catAxisLabelFontSize: 12,
      valAxisHidden: true, valAxisMinVal: 0,
      catGridLine: { style: "none" }, valGridLine: { style: "none" },
      barGapWidthPct: 35,
    });
    return seg;
  }

  const coffeeSeg = segPanel(0.6, 5.85, "hot_coffee", "Hot Coffee", [THEME.colors.accent1, THEME.colors.dk2]);
  const latteSeg = segPanel(6.85, 5.85, "iced_latte", "Iced Latte", [THEME.colors.accent3, THEME.colors.dk2]);

  function gapAt(seg, i) { return Math.round((seg.Yes[i].mean_probability - seg.No[i].mean_probability) * 1000) / 10; }
  const coffeeGapLow = gapAt(coffeeSeg, 0), coffeeGapHigh = gapAt(coffeeSeg, 2);
  const latteGapLow = gapAt(latteSeg, 0), latteGapHigh = gapAt(latteSeg, 2);

  const bullets = [
    { text: "Dining-plan holders show higher purchase probability than non-holders at every price, for both products — they aren't price-shy.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
    { text: `The gap is widest at the lowest price tested — ${Math.round(coffeeGapLow)} points for coffee, ${Math.round(latteGapLow)} points for latte — and narrows to ${Math.round(coffeeGapHigh)} and ${Math.round(latteGapHigh)} points by the highest price.`, options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
    { text: "Class year shows a similar-looking gap in the raw averages, but the regression on the next findings slide shows that's a proxy for dining-plan status, not an independent effect — so we don't show it twice here.", options: { color: THEME.colors.dk2, bullet: true } },
  ];
  slide.addText(bullets, { x: 0.6, y: 5.55, w: 12.1, h: 1.55, fontSize: 12.5, isTextBox: true, margin: 0, paraSpaceAfter: 8, bullet: { indent: 18 }, lineSpacingMultiple: 1.1 });
}

// ---------- Slide 5: Revenue peaks ----------
{
  const slide = addContentSlide("Where Revenue Peaks in the Tested Range", "Price × converted probability, for every segment and both products", "Findings");

  slide.addShape("roundRect", { x: 0.6, y: 1.7, w: 6.0, h: 2.1, rectRadius: 0.08, fill: { color: THEME.colors.dk1 } });
  slide.addText("Finding", { x: 0.95, y: 1.9, w: 5.3, h: 0.35, fontSize: 13, bold: true, color: THEME.colors.accent4, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    "For every segment tested, revenue is highest at the LOWEST price tested and falls steadily as price rises across all 3 points — both products.",
    { x: 0.95, y: 2.25, w: 5.3, h: 1.45, fontSize: 14, color: "FFFFFF", fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 }
  );

  slide.addShape("roundRect", { x: 6.9, y: 1.7, w: 5.85, h: 2.1, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
  slide.addText("What this does — and doesn't — prove", { x: 7.25, y: 1.9, w: 5.2, h: 0.35, fontSize: 13, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    "We never observe an interior peak — only that the true revenue-maximizing price is at or below our lowest tested point ($3.29 coffee / $5.29 latte), not that it IS that point.",
    { x: 7.25, y: 2.25, w: 5.2, h: 1.45, fontSize: 13, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 }
  );

  const coffeeRows = [["Price", "Prob.", "Revenue idx"]].concat(D.hot_coffee.overall.map((r) => [money(r.price), pct(r.mean_probability), r.revenue_index.toFixed(2)]));
  const latteRows = [["Price", "Prob.", "Revenue idx"]].concat(D.iced_latte.overall.map((r) => [money(r.price), pct(r.mean_probability), r.revenue_index.toFixed(2)]));

  slide.addText("Hot Coffee", { x: 0.6, y: 4.1, w: 5.9, h: 0.35, fontSize: 14, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(coffeeRows), { x: 0.6, y: 4.5, w: 5.9, h: 1.8, colW: [1.97, 1.97, 1.97], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });

  slide.addText("Iced Latte", { x: 6.9, y: 4.1, w: 5.85, h: 0.35, fontSize: 14, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(latteRows, THEME.colors.accent3), { x: 6.9, y: 4.5, w: 5.85, h: 1.8, colW: [1.95, 1.95, 1.95], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
}

// ---------- Slide 6: Statistical validation (significance + regression combined) ----------
{
  const slide = addContentSlide("Statistical Validation: Real Signal, Real Driver", "Friedman significance tests + a price-elasticity regression model", "Findings");

  slide.addShape("roundRect", { x: 0.6, y: 1.55, w: 12.1, h: 0.95, rectRadius: 0.07, fill: { color: THEME.colors.dk1 } });
  slide.addText(
    [
      { text: "Both demand curves are statistically rock-solid: ", options: { bold: true, color: THEME.colors.accent4 } },
      { text: `Hot Coffee (χ²=${D.significance["Hot Coffee"].price_points.friedman_chi2}, p<0.0001) and Iced Latte (χ²=${D.significance["Iced Latte"].price_points.friedman_chi2}, p<0.0001) — every pairwise price comparison significant after correction, for both products.`, options: { color: "F5E9DA" } },
    ],
    { x: 0.9, y: 1.72, w: 11.5, h: 0.65, fontSize: 13, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 }
  );

  function regRow(coef) {
    const sig = coef.p_value < 0.001 ? "***" : coef.p_value < 0.01 ? "**" : coef.p_value < 0.05 ? "*" : "";
    return [coef.coef.toFixed(3) + sig, coef.p_value < 0.001 ? "<0.001" : coef.p_value.toFixed(3)];
  }
  const coffeeReg = D.regression["Hot Coffee"].coefficients;
  const latteReg = D.regression["Iced Latte"].coefficients;
  const rows = [["Variable", "Coffee coef", "p", "Latte coef", "p"]];
  const names = [["price", "Price ($)"], ["is_dining_plan_yes", "Dining plan = Yes"], ["is_undergrad", "Undergrad"], ["is_female", "Female"]];
  names.forEach(([key, label]) => {
    const c = regRow(coffeeReg[key]);
    const l = regRow(latteReg[key]);
    rows.push([label, c[0], c[1], l[0], l[1]]);
  });
  slide.addTable(styledTable(rows), { x: 0.6, y: 2.75, w: 7.2, h: 2.1, colW: [2.2, 1.45, 1.0, 1.45, 1.1], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });
  slide.addText("*** p<0.001  ** p<0.01  * p<0.05       n=630 (210 respondents × 3 prices), clustered by respondent", { x: 0.6, y: 4.93, w: 7.2, h: 0.4, fontSize: 10.5, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });

  slide.addShape("roundRect", { x: 8.1, y: 2.75, w: 4.65, h: 3.9, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
  slide.addText("What the regression confirms", { x: 8.4, y: 2.95, w: 4.1, h: 0.4, fontSize: 13.5, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    [
      { text: "Every $0.10 price increase costs about 4.1 points of purchase probability for coffee, 2.6 points for latte (both p<0.001) — coffee demand is more price-sensitive per dollar.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
      { text: "Dining-plan status is an independent driver even after controlling for everything else.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
      { text: "The undergrad effect vanishes once dining-plan status is in the model (p=0.93 coffee, p=0.30 latte) — confirming the \"undergrads buy more\" pattern is really a dining-plan effect in disguise.", options: { color: THEME.colors.dk2, bullet: true } },
    ],
    { x: 8.4, y: 3.4, w: 4.1, h: 3.1, fontSize: 12, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, paraSpaceAfter: 10, lineSpacingMultiple: 1.15 }
  );
}

// ---------- Slide 7: Stony Brook comparable ----------
{
  const slide = addContentSlide("Real-World Benchmark: Stony Brook Campus", "A live, operating campus Dunkin' with working Dining Dollars integration", "Findings");

  slide.addShape("roundRect", { x: 0.6, y: 1.7, w: 5.7, h: 4.7, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 } });
  slide.addText("Dunkin' Express — Stony Brook", { x: 0.95, y: 1.95, w: 5.0, h: 0.4, fontSize: 15, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText("Confirmed live menu board, visited in person", { x: 0.95, y: 2.35, w: 5.0, h: 0.35, fontSize: 11.5, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });

  slide.addShape("roundRect", { x: 0.95, y: 2.85, w: 5.0, h: 1.3, rectRadius: 0.07, fill: { color: "FBF5EE" } });
  slide.addText("Large Hot Coffee (20oz)", { x: 1.2, y: 3.0, w: 3.0, h: 0.4, fontSize: 13, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
  slide.addText(money(D.stony_brook.hot_coffee_large_20oz), { x: 1.2, y: 3.4, w: 2.0, h: 0.65, fontSize: 32, bold: true, color: THEME.colors.accent2, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });

  slide.addText("No plain \"Iced Latte\" on the board — closest comparables:", { x: 0.95, y: 4.35, w: 5.0, h: 0.35, fontSize: 12.5, bold: true, color: THEME.colors.dk1, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
  let yy2 = 4.75;
  D.stony_brook.iced_latte_closest_comparables.forEach((c) => {
    slide.addText(c.item, { x: 1.2, y: yy2, w: 3.2, h: 0.4, fontSize: 13, color: THEME.colors.dk2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, valign: "middle" });
    slide.addText(money(c.price), { x: 4.4, y: yy2, w: 1.1, h: 0.4, fontSize: 14, bold: true, color: THEME.colors.accent2, fontFace: THEME.headFontFace, isTextBox: true, margin: 0, align: "right", valign: "middle" });
    yy2 += 0.55;
  });

  slide.addShape("roundRect", { x: 6.6, y: 1.7, w: 6.15, h: 4.7, rectRadius: 0.08, fill: { color: THEME.colors.dk1 } });
  slide.addText("A deliberate tension, not an error", { x: 6.95, y: 1.95, w: 5.5, h: 0.4, fontSize: 15, bold: true, color: THEME.colors.accent4, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    [
      { text: `Our survey says revenue is maximized toward the LOW end of the tested range. Stony Brook's actual campus Dunkin' charges ${money(D.stony_brook.hot_coffee_large_20oz)} — almost exactly our HIGH end ($3.69).`, options: { color: "F5E9DA", breakLine: true } },
      { text: "", options: { breakLine: true } },
      { text: "Why that's not a contradiction:", options: { bold: true, color: "FFFFFF", breakLine: true } },
      { text: "Stated purchase intent in a hypothetical survey is a known over/understater of real behavior. A store with real convenience, brand presence, and working Dining Dollars integration may face materially less elastic real demand than a survey captures in isolation.", options: { color: "F5E9DA", breakLine: true } },
      { text: "", options: { breakLine: true } },
      { text: "Dining Dollars integration is operationally proven — Stony Brook is existence proof, directly addressing this team's own flagged payment-parity risk from the competitive-landscape phase.", options: { color: THEME.colors.accent4, bold: true } },
    ],
    { x: 6.95, y: 2.5, w: 5.5, h: 3.7, fontSize: 13, isTextBox: true, margin: 0, lineSpacingMultiple: 1.2 }
  );
}

// ---------- Slide 8: Price recommendation (reasoning) ----------
{
  const slide = addContentSlide("Recommended Launch Price: The Reasoning", "Balancing the survey's revenue signal against the real-world benchmark", "Recommendation");

  const recs = [
    { product: "Large Hot Coffee (20oz)", price: "$3.49", sub: "vs. $3.29–$3.69 tested, $3.68 at Stony Brook" },
    { product: "Large Iced Latte (32oz)", price: "$5.59", sub: "vs. $5.29–$5.89 tested, no direct Stony Brook match" },
  ];
  const cardW = 5.9, y = 1.75, h = 1.7;
  recs.forEach((r, i) => {
    const x = 0.6 + i * (cardW + 0.3);
    slide.addShape("roundRect", { x, y, w: cardW, h, rectRadius: 0.08, fill: { color: "FFFFFF" }, line: { color: "E6D9C8", width: 1 }, shadow: { type: "outer", color: "2B1B12", opacity: 0.12, blur: 6, offset: 2, angle: 90 } });
    slide.addText(r.product, { x: x + 0.3, y: y + 0.18, w: cardW - 0.6, h: 0.4, fontSize: 14, bold: true, color: THEME.colors.dk1, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
    slide.addText(r.price, { x: x + 0.3, y: y + 0.5, w: 2.5, h: 0.85, fontSize: 38, bold: true, color: THEME.colors.accent1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
    slide.addText(r.sub, { x: x + 0.3, y: y + 1.35, w: cardW - 0.6, h: 0.3, fontSize: 11.5, italic: true, color: THEME.colors.accent2, fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0 });
  });

  slide.addText("The case for the middle, not the floor", { x: 0.6, y: 3.7, w: 12.1, h: 0.4, fontSize: 15, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  const bullets = [
    { text: "The survey's revenue signal points toward the lowest tested price — but we never bracketed a true peak, so treating $3.29/$5.29 as proven-optimal overstates the data's precision.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
    { text: "The middle price point captures most of the volume advantage of pricing low, while leaving margin versus the floor and staying within a range a real comparable campus store (Stony Brook) already operates profitably near.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
    { text: "This is a volume-vs-margin judgment call, not a statistically certain optimum — we'd revisit with real sales data after a soft launch.", options: { color: THEME.colors.dk2, bullet: true } },
  ];
  slide.addText(bullets, { x: 0.6, y: 4.15, w: 12.1, h: 2.6, fontSize: 13.5, isTextBox: true, margin: 0, paraSpaceAfter: 10, lineSpacingMultiple: 1.1 });
}

// ---------- Slide 9: Price discrimination ----------
{
  const slide = addContentSlide("Price Discrimination: What the Segments Argue For", "Dining-plan status — not class year — is the segment that really buys MORE at every price", "Recommendation");

  const latteRev = D.revenue_maximizing.filter((r) => r.product === "Iced Latte" && (r.segment === "dining_plan" || r.segment === "student_status"));
  const rows = [["Segment", "At lowest tested price, prob.", "Revenue index"]];
  latteRev.forEach((r) => rows.push([r.segment_value, pct(r.mean_probability), r.revenue_index.toFixed(2)]));
  slide.addText("Iced latte, revenue index by segment", { x: 0.6, y: 1.65, w: 5.9, h: 0.35, fontSize: 13, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addTable(styledTable(rows, THEME.colors.accent3), { x: 0.6, y: 2.05, w: 5.9, h: 2.3, colW: [2.2, 2.0, 1.7], border: { type: "solid", color: "E6D9C8", pt: 0.75 }, autoPage: false });

  slide.addShape("roundRect", { x: 6.9, y: 1.65, w: 5.85, h: 2.7, rectRadius: 0.08, fill: { color: THEME.colors.dk1 } });
  slide.addText("The counterintuitive finding", { x: 7.25, y: 1.85, w: 5.2, h: 0.35, fontSize: 13.5, bold: true, color: THEME.colors.accent4, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  slide.addText(
    "Dining-plan holders aren't price-shy — they're the segment MOST willing to pay, and the regression confirms this holds even after controlling for everything else. Undergrads look the same way in the raw averages, but that's mostly because undergrads disproportionately have dining plans — once dining-plan status is accounted for, class year alone adds nothing. A blanket \"student discount\" would discount the customers already most willing to buy at full price.",
    { x: 7.25, y: 2.25, w: 5.2, h: 2.0, fontSize: 12, color: "F5E9DA", fontFace: THEME.bodyFontFace, isTextBox: true, margin: 0, lineSpacingMultiple: 1.15 }
  );

  slide.addText("What we'd recommend instead", { x: 0.6, y: 4.65, w: 12.1, h: 0.4, fontSize: 15, bold: true, color: THEME.colors.dk1, fontFace: THEME.headFontFace, isTextBox: true, margin: 0 });
  const bullets = [
    { text: "Prioritize Dining Dollars integration operationally (proven feasible at Stony Brook) over a price discount — it converts an already-high-willingness segment into actual purchases by removing payment friction, not price.", options: { color: THEME.colors.dk2, breakLine: true, bullet: true } },
    { text: "If a promotion is wanted, target it at non-dining-plan holders specifically (the segment the regression shows is actually price-resistant), not undergrads as a class — standard price discrimination logic: discount the price-sensitive segment, not the one already willing to pay.", options: { color: THEME.colors.dk2, bullet: true } },
  ];
  slide.addText(bullets, { x: 0.6, y: 5.1, w: 12.1, h: 1.8, fontSize: 13.5, isTextBox: true, margin: 0, paraSpaceAfter: 8, lineSpacingMultiple: 1.1 });
}

// ---------- write ----------
(async () => {
  const outPath = path.join(__dirname, "Dunkin_Pricing_Analysis.pptx");
  await pres.writeFile({ fileName: outPath });
  await applyTheme(outPath, THEME);
  console.log("Wrote", outPath);
})();
