// HearthBudget charts — one job: turn numbers into small inline SVG pictures
// (a donut for spending by category, bars for month against month). No library,
// no network: the pictures are drawn from the figures themselves.

export function donutChart(slices, size = 190) {
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, thick = 30;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="No spending yet">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ece6d9" stroke-width="${thick}"/>
      <text x="${cx}" y="${cy}" text-anchor="middle" font-size="15" fill="#5a6b62">No spending</text></svg>`;
  }
  let angle = -Math.PI / 2;
  const arcs = slices.filter((s) => s.value > 0).map((s) => {
    const frac = s.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${thick}"/>`;
  }).join("");
  const hole = `<circle cx="${cx}" cy="${cy}" r="${r - thick / 2 - 4}" fill="#fff"/>
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="#5a6b62">Spent</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="17" font-weight="700" fill="#22312a">$${Math.round(total).toLocaleString("en-US")}</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total $${Math.round(total).toLocaleString("en-US")}">${arcs}${hole}</svg>`;
}

export function monthBars(rows) {
  // rows: [{label, income, spent}] — two bars per month, income green, spent amber.
  const max = Math.max(1, ...rows.flatMap((r) => [r.income, r.spent]));
  const cols = rows.map((r) => {
    const ih = Math.max(3, Math.round((r.income / max) * 120));
    const sh = Math.max(3, Math.round((r.spent / max) * 120));
    return `<div class="col" title="${r.label}: income $${r.income.toLocaleString("en-US")}, spent $${r.spent.toLocaleString("en-US")}">
      <div style="display:flex;align-items:end;gap:4px;height:124px">
        <i style="height:${ih}px;background:#1f6f4a"></i>
        <i style="height:${sh}px;background:#c98a1b"></i>
      </div><span>${r.label}</span></div>`;
  }).join("");
  return `<div class="bars" role="img" aria-label="Income and spending by month">${cols}</div>
    <p class="small muted"><span style="color:#1f6f4a">■</span> Income &nbsp; <span style="color:#c98a1b">■</span> Spent</p>`;
}
