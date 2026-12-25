import { html, nothing, svg } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import {
  arcPath, place, polar, renderArcLabels, renderBand, renderFrame, renderMarks,
  renderPivot, renderPointer, renderReadout
} from './shared.js';

/** `r` is the outer edge of the band; the diameter sits above the readout. */
const geometry = ({width, height}, font) => {
  const readout = font * 1.55;
  let cy = height - readout - font * .5;
  let r = Math.max(0, Math.min(cy - font * 1.2, width / 2 - font * 1.6));
  // too small to carry tick labels: drop them and give the dial their room
  const compact = r < font * 2;
  if (compact) {
    cy = height - readout - 2;
    r = Math.max(0, Math.min(cy - 2, width / 2 - 2));
  }
  return {cx: width / 2, cy, r, band: r * .2, readout, compact};
};

/** 180° filled threshold semicircle with the readout beneath it. */
export const renderSemi = gauge => {
  const {dimensions} = gauge;
  const font = parseFloat(gauge.tickSize);
  const {cx, cy, r, band, readout, compact} = geometry(dimensions, font);
  const [from, to] = [gauge.val2Deg(gauge.min), gauge.val2Deg(gauge.max)];
  const center = r - band / 2;
  const angle = pct => from + (to - from) * pct;

  return renderFrame(gauge, {
    under: html`<div class="face" style=${styleMap(place(dimensions, {x: cx - r, y: cy - r, w: r * 2, h: r}))}></div>`,
    drawing: svg`
      ${renderBand(gauge, (a, b) => arcPath(cx, cy, center, angle(a), angle(b)), band)}
      ${renderMarks(gauge, ({d}, offset) => polar(cx, cy, center + offset, d), band)}
      ${compact ? nothing : renderArcLabels(gauge, cx, cy, r + font * .25)}
      ${renderPointer(gauge, {cx, cy, tip: r - band * .35, tail: -r * .07, width: r * .1})}
      ${renderPivot(cx, cy)}`,
    readout: renderReadout(gauge, {...place(dimensions, {x: 0, y: dimensions.height - readout}), right: '0'})
  });
};
