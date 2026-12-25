/**
 * Drawing helpers for the SVG variants. SVG units are the resolved pixel size.
 * Anything themeable is left to CSS, so custom property changes apply without
 * a re-render.
 */
import { html, nothing, svg } from 'lit';
import { guard } from 'lit/directives/guard.js';
import { styleMap } from 'lit/directives/style-map.js';
import {px} from '../util.js';

const FLUID_SLICES = 60;
/** Each segment runs slightly into the next one to hide antialiasing seams. */
const SEAM = .004;
/** How far the border end caps run past the track; bounds --band-border-width. */
const CAP = .05;

const round2 = n => Math.round(n * 100) / 100;

/** Point at radius `r` from (cx, cy), where 0° is up and positive is clockwise. */
export const polar = (cx, cy, r, deg) => {
  const rad = deg * Math.PI / 180;
  return [round2(cx + r * Math.sin(rad)), round2(cy - r * Math.cos(rad))];
};

export const arcPath = (cx, cy, r, fromDeg, toDeg) => {
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  const clockwise = toDeg > fromDeg ? 1 : 0;
  return `M ${polar(cx, cy, r, fromDeg)} A ${round2(r)} ${round2(r)} 0 ${large} ${clockwise} ${polar(cx, cy, r, toDeg)}`;
};

/** Threshold colors as ranges of the 0-1 scale. */
const colorSegments = thresholds => {
  if (thresholds.fluid) {
    return Array.from({length: FLUID_SLICES}, (_, i) => ({
      from: i / FLUID_SLICES,
      to: (i + 1) / FLUID_SLICES,
      color: `${thresholds.getColor((i + .5) / FLUID_SLICES)}`
    }));
  }
  const {inputs} = thresholds;
  return inputs.map(({pos, color}, i) => ({from: pos, to: inputs[i + 1]?.pos ?? 1, color: `${color}`}));
};

/**
 * The threshold band, stroked along a track.
 * @param {(from: number, to: number) => string} path track between two 0-1 positions
 * @param {number} thickness default for --band-width
 */
export const renderBand = (gauge, path, thickness) => {
  const {thresholds, effectiveVariant, dimensions} = gauge;
  return guard([thresholds, thresholds.fluid, effectiveVariant, dimensions.width], () => {
    const segments = colorSegments(thresholds);
    const last = segments.length - 1;
    // The "cap" paths run off each end of the track; CSS dashes them down to
    // the border width.
    return svg`
      <g class="band" style="--_band-width: ${px(round2(thickness))}">
        <path class="band-edge" d=${path(0, 1)}></path>
        <path class="band-edge cap" d=${path(0, -CAP)}></path>
        <path class="band-edge cap" d=${path(1, 1 + CAP)}></path>
        ${segments.map(({from, to, color}, i) => svg`
          <path class="band-segment" stroke=${color} d=${path(from, i === last ? to : Math.min(1, to + SEAM))}></path>`)}
      </g>`;
  });
};

/**
 * Tick marks, centered on the band. Each is a line reaching `reach` either side
 * of the band center which CSS dashes down to --tick-length.
 * @param {(tick: {v: number, d: number}, offset: number) => number[]} pointAt
 */
export const renderMarks = (gauge, pointAt, reach) => {
  const mark = minor => tick => {
    const [x1, y1] = pointAt(tick, -reach);
    const [x2, y2] = pointAt(tick, reach);
    return svg`<line class=${minor ? 'mark minor' : 'mark'} x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>`;
  };
  return svg`
    <g style="--_reach: ${px(round2(reach))}">
      ${gauge.ticks?.map(mark(false))}
      ${gauge.minor.map(mark(true))}
    </g>`;
};

/** Average glyph width of the digits, relative to the font size. */
const GLYPH = .55;
const LABEL_GAP = .1;

/**
 * Which tick labels fit without colliding. The first and last are always kept.
 * Evenly spaced ticks are thinned by a constant stride, so the scale stays
 * regular; uneven ones (thresholds) are kept greedily.
 * @param {string[]} texts label text per tick
 * @param {number[]} at position of each tick along the scale, in px
 * @returns {number[]} indexes to draw
 */
export const fitLabels = (texts, at, font) => {
  const last = texts.length - 1;
  const clear = (a, b) => Math.abs(at[b] - at[a]) >=
    ((`${texts[a]}`.length + `${texts[b]}`.length) * GLYPH / 2 + LABEL_GAP) * font;
  const all = texts.map((_, i) => i);
  if (last < 2) {
    return all;
  }
  const step = at[1] - at[0];
  if (at.every((x, i) => !i || Math.abs(x - at[i - 1] - step) < .5)) {
    for (let stride = 1; stride < last; stride++) {
      const kept = all.filter(i => i === last || (i % stride === 0 && last - i >= stride));
      if (kept.every((i, n) => !n || clear(kept[n - 1], i))) {
        return kept;
      }
    }
    return [0, last];
  }
  const kept = [0];
  for (let i = 1; i < last; i++) {
    if (clear(kept[kept.length - 1], i) && clear(i, last)) {
      kept.push(i);
    }
  }
  return [...kept, last];
};

/** Tick labels with their baselines tangent to the arc. */
export const renderArcLabels = (gauge, cx, cy, r) => {
  const ticks = gauge.ticks ?? [];
  const font = parseFloat(gauge.tickSize);
  const texts = ticks.map((_, i) => gauge.tickAt(i) ?? '');
  // measured where the glyphs are, a little outside the baseline radius
  const at = ticks.map(tick => tick.d * Math.PI / 180 * (r + font * .35));
  return fitLabels(texts, at, font).map(i => svg`
    <g transform="translate(${polar(cx, cy, r, ticks[i].d)}) rotate(${round2(ticks[i].d)})">
      <text class="mark-label">${texts[i]}</text>
    </g>`);
};

/**
 * Pointer for the polar variants, drawn between two radii of the pivot.
 * `tail` may depend on the angle (the arc pivot is outside the box).
 */
export const renderPointer = (gauge, {cx, cy, tip, tail, width}) => {
  if (!gauge.hasValue) {
    return nothing;
  }
  const deg = gauge.val2Deg(gauge.numericValue);
  const from = typeof tail === 'function' ? tail(deg) : tail;
  if (gauge.effectiveHand === 'needle') {
    const [x1, y1] = polar(cx, cy, from, deg);
    const [x2, y2] = polar(cx, cy, tip, deg);
    return svg`<line class="pointer needle" x1=${x1} y1=${y1} x2=${x2} y2=${y2}></line>`;
  }
  // same proportions as the round hand: widest 5% up from the tail
  const [sx, sy] = polar(cx, cy, from + (tip - from) * .05, deg);
  const [dx, dy] = polar(0, 0, width / 2, deg + 90);
  const points = [
    polar(cx, cy, tip, deg),
    [round2(sx + dx), round2(sy + dy)],
    polar(cx, cy, from, deg),
    [round2(sx - dx), round2(sy - dy)]
  ].join(' ');
  return svg`<polygon class="pointer diamond" points=${points}></polygon>`;
};

export const renderPivot = (cx, cy) => svg`<circle class="pivot" cx=${round2(cx)} cy=${round2(cy)}></circle>`;

/** Position an HTML layer in percentages, so it tracks a host resized by CSS. */
export const place = ({width, height}, {x, y, w, h}) => {
  const style = {left: `${round2(x / width * 100)}%`, top: `${round2(y / height * 100)}%`};
  if (w !== undefined) {
    style.width = `${round2(w / width * 100)}%`;
  }
  if (h !== undefined) {
    style.height = `${round2(h / height * 100)}%`;
  }
  return style;
};

/** Value and label. `plain` is a round-only option, so it is ignored here. */
export const renderReadout = (gauge, position, {stacked = false, fontSize = gauge.tickSize} = {}) => {
  const style = {
    boxShadow: `inset 0 -4px 8px ${gauge.valueColor}`,
    fontSize
  };
  let label = nothing;
  if (gauge.label) {
    label = stacked ? html`<br>${gauge.label}` : ` ${gauge.label}`;
  }
  return html`
    <div class="lbl readout" style=${styleMap(position)}>
      <span style=${styleMap(style)}><strong>${gauge.displayValue}</strong>${label}</span>
    </div>`;
};

/** Shared frame: optional HTML layers under the SVG, readout on top. */
export const renderFrame = (gauge, {under = nothing, drawing, readout, fontSize = gauge.tickSize}) => {
  const {width, height} = gauge.dimensions;
  return html`
    <div class="lg-box gauge-${gauge.effectiveVariant}">
      ${under}
      <svg viewBox="0 0 ${round2(width)} ${round2(height)}" style="font-size: ${fontSize}" aria-hidden="true">
        ${drawing}
      </svg>
      ${readout}
    </div>`;
};
