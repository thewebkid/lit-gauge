import { nothing, svg } from 'lit';
import {px} from '../util.js';
import {fitLabels, place, renderBand, renderFrame, renderMarks, renderReadout} from './shared.js';

const marker = (gauge, x, y, reach) => {
  if (!gauge.hasValue) {
    return nothing;
  }
  if (gauge.effectiveHand === 'needle') {
    return svg`<line class="pointer needle" x1=${x} y1=${y - reach} x2=${x} y2=${y + reach}></line>`;
  }
  const half = reach / 2;
  return svg`<polygon class="pointer diamond"
    points="${x},${y - reach} ${x + half},${y} ${x},${y + reach} ${x - half},${y}"></polygon>`;
};

/** Horizontal threshold strip with a sliding indicator, min on the left. */
export const renderBar = gauge => {
  const {dimensions} = gauge;
  // Cap font size to the bar's height so labels + band + readout fit at narrow widths.
  const font = Math.min(parseFloat(gauge.tickSize), dimensions.height * .22);
  const fontSize = px(font.toFixed(1));
  const margin = font * 1.5;
  const length = Math.max(0, dimensions.width - margin * 2);
  const band = dimensions.height * .17;
  const reach = band * .9;
  const baseline = font * 1.05;
  const y = baseline + font * .25 + reach;

  const x = pct => Math.round((margin + length * pct) * 100) / 100;
  const xAt = v => x(gauge.pct(v));

  const ticks = gauge.ticks ?? [];
  const texts = ticks.map((_, i) => gauge.tickAt(i) ?? '');
  const shown = fitLabels(texts, ticks.map(tick => xAt(tick.v)), font);

  return renderFrame(gauge, {
    fontSize,
    drawing: svg`
      ${renderBand(gauge, (a, b) => `M ${x(a)} ${y} L ${x(b)} ${y}`, band)}
      ${renderMarks(gauge, ({v}, offset) => [xAt(v), y + offset], band)}
      ${shown.map(i => svg`
        <text class="mark-label" x=${xAt(ticks[i].v)} y=${baseline}>${texts[i]}</text>`)}
      ${marker(gauge, gauge.hasValue ? xAt(gauge.numericValue) : 0, y, reach)}`,
    readout: renderReadout(gauge, {...place(dimensions, {x: 0, y: y + reach + 2}), right: '0'}, {fontSize})
  });
};
