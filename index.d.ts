import { LitElement } from 'lit';

export type GaugeVariant = 'round' | 'semi' | 'arc' | 'bar' | 'corner';
export type GaugeHand = 'diamond' | 'needle';

export interface GaugeVariantInfo {
  /** Locked width / height ratio. */
  readonly aspectRatio: number;
  readonly defaultHand: GaugeHand;
  /** Hand rotation in degrees at [min, max]; 0 is up, positive clockwise. */
  readonly angleRange: readonly [number, number];
  readonly sweepDeg: number;
  /** Maps a 0-1 position on the scale (clamped) to a rotation. */
  readonly val2Deg: (pct: number) => number;
}

export declare const GAUGE_VARIANTS: Readonly<Record<GaugeVariant, GaugeVariantInfo>>;

/** Locked width / height ratio; unrecognized variants use `round`. */
export declare const getVariantAspect: (variant?: string) => number;

/** `width` wins over `height`, which wins over `size`. Invalid inputs are skipped. */
export declare const resolveDimensions: (input?: {
  variant?: string;
  size?: number;
  width?: number;
  height?: number;
}) => { width: number; height: number };

/** Options bag accepted by `el.options = { ... }`. */
export interface LitGaugeOptions {
  size?: number;
  width?: number;
  height?: number;
  variant?: GaugeVariant;
  hand?: GaugeHand;
  /** CSV string or numeric array of threshold boundaries. */
  scaleValues?: string | number[];
  /** CSV string or color array — length must be `scaleValues.length - 1`. */
  scaleColors?: string | string[];
  value?: number;
  fluidColors?: boolean;
  label?: string;
  /** Numeric divisor, CSV positions, or `"thresholds"`. */
  ticks?: string | number;
  tickLabels?: string;
  minorTicks?: number;
  plain?: boolean;
  valuePrecision?: number;
  setDynamicOuterColor?: boolean;
}

export declare const px: (n: number | string) => string;

/**
 * Snazzy Lit gauge web component for visualizing telemetry.
 * Prefer the `<live-gauge>` tag; `<lit-gauge>` remains for compatibility.
 */
export declare class LitGauge extends LitElement {
  size: number;
  /** Wins over `height` and `size`. */
  width?: number;
  /** Wins over `size`. */
  height?: number;
  variant: GaugeVariant;
  /** Empty for the variant default. */
  hand: GaugeHand | '';
  scaleValues: string;
  scaleColors: string;
  value: number;
  fluidColors: boolean;
  label: string;
  ticks: string | Array<{ d: number; v: number }>;
  tickLabels: string;
  minorTicks: number;
  plain: boolean;
  valuePrecision: number;
  setDynamicOuterColor: boolean;
  options: LitGaugeOptions;

  /** Set when scale/threshold parsing fails. */
  errors: Array<Record<string, string>>;
  hasErrors: boolean;

  readonly min: number | undefined;
  readonly max: number | undefined;
  readonly spread: number | undefined;

  readonly effectiveVariant: GaugeVariant;
  readonly effectiveHand: GaugeHand;
  readonly dimensions: { width: number; height: number };
  /** Position of a value on the scale, clamped to 0-1. */
  pct(v: number): number;

  /** Maps a scale value to a needle rotation in degrees. */
  readonly val2Deg: (v: number) => number;
}

/** Preferred custom element class (`<live-gauge>`). */
export declare class LiveGauge extends LitGauge {}

declare global {
  interface HTMLElementTagNameMap {
    'live-gauge': LiveGauge;
    /** @deprecated Use `live-gauge`. */
    'lit-gauge': LitGauge;
  }
}

export {};
