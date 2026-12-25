import {renderRound} from './round.js';
import {renderSemi} from './semi.js';
import {renderArc} from './arc.js';
import {renderBar} from './bar.js';
import {renderCorner} from './corner.js';

export const DEFAULT_VARIANT = 'round';
export const DEFAULT_SIZE = 300;
export const HANDS = Object.freeze(['diamond', 'needle']);

/**
 * `angleRange` is the hand rotation in degrees at [min, max]: 0 points up and
 * positive is clockwise. `round` is drawn inside a mirrored wrapper, so its
 * range reads counter-clockwise here. `bar` is linear and never rotates.
 */
const defineVariant = ({aspectRatio, defaultHand = 'diamond', angleRange}) => {
  const [from, to] = angleRange;
  return Object.freeze({
    aspectRatio,
    defaultHand,
    angleRange: Object.freeze(angleRange),
    sweepDeg: Math.abs(to - from),
    /** @param {number} pct position on the scale, clamped to 0-1 */
    val2Deg: pct => from + (to - from) * Math.min(1, Math.max(0, pct))
  });
};

export const GAUGE_VARIANTS = Object.freeze({
  round: defineVariant({aspectRatio: 1, angleRange: [134, -136]}),
  semi: defineVariant({aspectRatio: 1.8, angleRange: [-90, 90]}),
  arc: defineVariant({aspectRatio: 1.65, defaultHand: 'needle', angleRange: [-22.5, 22.5]}),
  bar: defineVariant({aspectRatio: 3.5, angleRange: [0, 0]}),
  corner: defineVariant({aspectRatio: 1, angleRange: [-90, 0]})
});

export const VARIANT_RENDERERS = Object.freeze({
  round: renderRound,
  semi: renderSemi,
  arc: renderArc,
  bar: renderBar,
  corner: renderCorner
});

export const normalizeVariant = variant =>
  Object.prototype.hasOwnProperty.call(GAUGE_VARIANTS, variant) ? variant : DEFAULT_VARIANT;

/** Locked width / height ratio for a variant. */
export const getVariantAspect = variant => GAUGE_VARIANTS[normalizeVariant(variant)].aspectRatio;

const isDimension = n => Number.isFinite(Number(n)) && Number(n) > 0;

/** `width` wins over `height`, which wins over `size`. Invalid inputs are skipped. */
export const resolveDimensions = ({variant, size, width, height} = {}) => {
  const aspect = getVariantAspect(variant);
  if (isDimension(width)) {
    return {width: Number(width), height: Number(width) / aspect};
  }
  if (isDimension(height)) {
    return {width: Number(height) * aspect, height: Number(height)};
  }
  const fallback = isDimension(size) ? Number(size) : DEFAULT_SIZE;
  return {width: fallback, height: fallback / aspect};
};
