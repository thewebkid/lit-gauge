export const px = n => `${n}px`;

/** Trims floating-point noise (0.30000000000000004 → 0.3). */
export const cleanNumber = n => Number(n.toPrecision(12));

/**
 * Fewest decimals (up to 6) that keep every tick label close to its real
 * position. Independent of the readout's valuePrecision.
 */
export const labelDecimals = values => {
  const gaps = values.slice(1).map((v, i) => Math.abs(v - values[i])).filter(g => g > 0);
  const tolerance = (gaps.length ? Math.min(...gaps) : 1) * .025;
  let d = 0;
  while (d < 6 && values.some(v => Math.abs(v - Number(v.toFixed(d))) > tolerance)) {
    d++;
  }
  return d;
};
