import { html, nothing, svg } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import {
  arcPath, place, polar, renderArcLabels, renderBand, renderFrame, renderMarks,
  renderPivot, renderPointer, renderReadout
} from './shared.js';

/** 90° quarter-round dial, pivoting bottom-right from 9 to 12 o'clock. */
export const renderCorner = gauge => {
  const {dimensions} = gauge;
  const {width, height} = dimensions;
  const font = parseFloat(gauge.tickSize);
  // too small to carry tick labels: drop them and give the dial their room
  const compact = width - font * 2.15 < font * 2;
  const inset = compact ? Math.min(font * .8, width * .1) : font * .8;
  const cx = width - inset;
  const cy = height - inset;
  const r = Math.max(0, cx - (compact ? 2 : font * 1.35));
  const band = r * .14;

  const [from, to] = [gauge.val2Deg(gauge.min), gauge.val2Deg(gauge.max)];
  const center = r - band / 2;
  const angle = pct => from + (to - from) * pct;
  const pctOf = (n, total) => `${(n / total * 100).toFixed(2)}%`;

  // The bezel holds the tick labels; its quarter circle is centered on the pivot.
  const bezel = {borderRadius: `${pctOf(cx, width)} 0 0 0 / ${pctOf(cy, height)} 0 0 0`};
  const face = place(dimensions, {x: cx - r, y: cy - r, w: r, h: r});

  return renderFrame(gauge, {
    under: html`
      <div class="bezel" style=${styleMap(bezel)}></div>
      <div class="face" style=${styleMap(face)}></div>`,
    drawing: svg`
      ${renderBand(gauge, (a, b) => arcPath(cx, cy, center, angle(a), angle(b)), band)}
      ${renderMarks(gauge, ({d}, offset) => polar(cx, cy, center + offset, d), band)}
      ${compact ? nothing : renderArcLabels(gauge, cx, cy, r + font * .25)}
      ${renderPointer(gauge, {cx, cy, tip: r - band * .35, tail: 0, width: r * .08})}
      ${renderPivot(cx, cy)}`,
    // top-left is outside the dial, so the hand never crosses the readout
    readout: renderReadout(gauge, {left: '0', top: '0'}, {stacked: true})
  });
};
