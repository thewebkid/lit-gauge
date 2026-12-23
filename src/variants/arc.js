import { svg } from 'lit';
import {
  arcPath, place, polar, renderArcLabels, renderBand, renderFrame, renderMarks,
  renderPointer, renderReadout
} from './shared.js';

const HALF_SWEEP = 22.5;

/**
 * The pivot (cx, cy) is well below the box and is never drawn. `r` is the outer
 * edge of the band, whose chord spans 80% of the width.
 */
export const arcGeometry = ({width, height}) => {
  const r = .8 * width / (2 * Math.sin(HALF_SWEEP * Math.PI / 180));
  return {cx: width / 2, cy: .28 * height + r, r, band: .05 * width};
};

/** Fixed 45° shallow band, with only the visible part of the needle. */
export const renderArc = gauge => {
  const {dimensions} = gauge;
  const font = parseFloat(gauge.tickSize);
  const {cx, cy, r, band} = arcGeometry(dimensions);
  const [from, to] = [gauge.val2Deg(gauge.min), gauge.val2Deg(gauge.max)];
  const center = r - band / 2;
  const angle = pct => from + (to - from) * pct;

  const width = .024 * dimensions.width;
  const bottom = dimensions.height - Math.max(2, width / 4);
  // distance from the pivot to where the needle enters the box
  const tail = deg => (cy - bottom) / Math.cos(deg * Math.PI / 180);

  return renderFrame(gauge, {
    drawing: svg`
      ${renderBand(gauge, (a, b) => arcPath(cx, cy, center, angle(a), angle(b)), band)}
      ${renderMarks(gauge, ({d}, offset) => polar(cx, cy, center + offset, d), band)}
      ${renderArcLabels(gauge, cx, cy, r + font * .3)}
      ${renderPointer(gauge, {cx, cy, tip: r + band * .6, tail, width})}`,
    readout: renderReadout(gauge, {...place(dimensions, {x: 0, y: .64 * dimensions.height}), right: '0'})
  });
};
