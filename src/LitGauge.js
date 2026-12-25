import { html, LitElement } from 'lit';
import {guageStyles} from './css.js';
import {variantStyles} from './variants/styles.js';
import {Thresholds} from './thresholds';
import {isType} from './my-type.js';
import {Color} from 'modern-color';
import {cleanNumber, labelDecimals, px} from './util.js';
import {
  DEFAULT_VARIANT, GAUGE_VARIANTS, HANDS, VARIANT_RENDERERS,
  normalizeVariant, resolveDimensions
} from './variants/registry.js';

export {px};

const NO_VALUE = '--';
export class LitGauge extends LitElement {
  static styles = [guageStyles, variantStyles];

  static properties = {
    size: { type: Number }, //50-1000
    width: { type: Number }, // wins over height and size
    height: { type: Number }, // wins over size
    variant: { type: String }, // round (default), semi, arc, bar, corner
    hand: { type: String }, // diamond, needle
    scaleValues: {type: String}, //0,10, 40, 65, 90,100
    scaleColors: {type: String}, //blue, aqua, green, yellow, red
    value: { type: Number }, //50
    fluidColors: { type: Boolean }, //false
    label: {type: String}, //RPM
    ticks: { type: String}, //thresholds, auto, or csv: 20,40,60,80
    tickLabels: {type: String}, // optional
    thresholds: {type: Object},
    minorTicks: {type: Number},
    plain: {type: Boolean},
    valuePrecision: {type: Number},
    setDynamicOuterColor: {type: Boolean},
    options: {type: Object}
  };

  constructor() {
    super();
    this.size = 300;
    this.variant = DEFAULT_VARIANT;
    this.hand = '';
    this.scaleValues = `0,10,20,70,80,90,100`;
    this.scaleColors = '#666, #888, green, yellow, orange, red';
    this.value = 0;
    this.valuePrecision = 0;

    //this.fluidColors = true;
    this.ticks = '10';//'0,10,20,30,40,50,60,70,80,90,100';
    this.minorTicks = 5;

    //this.label = 'Degrees'
    this.errors = [];
    this.hasErrors = false;
  }
  errorHandler(type, message){
    console.error({[type + 'Error']: message});
    this.errors.push({[type + 'Error']: message});
    this.hasErrors = true;
  }

  initThresholds(){
    this.errors = [];
    this.hasErrors = false;

    let {scaleValues, scaleColors, fluidColors} = this;
    // Do not pass this.min/this.max — those getters read the previous
    // thresholds and would lock the range when scaleValues change.
    const thresholdArgs = {
      values: scaleValues,
      colors: scaleColors,
      fluid: fluidColors
    };

    const errCallback = (type, message) => this.errorHandler(type, message);
    this.thresholds = Thresholds.fromScaleAttributes(thresholdArgs, errCallback);
    if (!this.errors.length){
      this.ticks = this.tickAttr;
    }
  }

  willUpdate(props) {
    // Apply options before other threshold work so a full config object wins.
    if (props.has('options') && this.options) {
      for (const [k, v] of Object.entries(this.options)) {
        if (k === 'options') continue;
        this[k] = v;
      }
      this.initThresholds();
    } else if (this.hasUpdated) {
      // Not gated on this.thresholds: bad input leaves it unset, and the next
      // good input has to be able to rebuild it.
      if (props.has('fluidColors') && this.thresholds) {
        this.thresholds.fluid = this.fluidColors;
      }
      const reinit = ['scaleColors', 'scaleValues', 'minorTicks'].some(key => props.has(key));
      if (reinit) {
        this.initThresholds();
      } else if (props.has('variant')) {
        // tick angles are cached when ticks are generated
        this.ticks = this.tickAttr;
      }
    }

    // Private custom properties rather than inline width/height, so that
    // consumer stylesheets can still override the host size.
    const {width, height} = this.dimensions;
    this.style.setProperty('--_lg-width', px(width));
    this.style.setProperty('--_lg-height', px(height));
    super.willUpdate(props);
  }

  /**
   * Colors the round variant's center cap. Re-run when the dial or `plain`
   * changes, and by the theme probe when --hand-color or --pivot-color does.
   */
  styleCenterCap() {
    const dial = this.shadowRoot?.querySelector('div.dial');
    const probe = this.shadowRoot?.querySelector('.theme-probe');
    if (!dial || !probe) {
      return;
    }
    this._styledDial = dial;
    ['--center-color', '--center-gradient', '--center-shadow']
      .forEach(name => dial.style.removeProperty(name));

    const pivotColor = getComputedStyle(this).getPropertyValue('--pivot-color').trim();
    if (pivotColor) {
      dial.style.setProperty('--center-color', pivotColor);
      dial.style.setProperty('--center-gradient', 'none');
      dial.style.setProperty('--center-shadow', pivotColor);
      return;
    }
    // the probe resolves --hand-color to a plain color, whatever syntax was used
    const handColor = Color.parse(getComputedStyle(probe).color);
    if (!handColor?.hsl) {
      return;
    }
    // center dial button should be like the hand color
    if (handColor.hsl.l < 40) {
      dial.style.setProperty('--center-color', handColor.darken(.2));
      let {r, g, b} = handColor.lighten(.35);
      let cg = `radial-gradient(ellipse at center,
      rgba(${r}, ${g}, ${b}, 1) 0%,
      rgba(${r}, ${g}, ${b}, .8) 22%,
      rgba(0,0,0, .5) 22%,
      rgba(${r}, ${g}, ${b}, .4) 27%,
      rgba(0,0,0, .2) 100%
    )${this.plain ? '' : ',conic-gradient(from 180deg at 50.0% 50.0%,rgba(0,0,0,0) 98.00deg,rgba(255,255,255,0.3) 103.00deg, rgba(255,255,255,0.5) 180.00deg,      rgba(255,255,255,0.3) 257.00deg,      rgba(0,0,0,0) 265.00deg    )'}`;
      dial.style.setProperty('--center-gradient', cg);
    } else {
      dial.style.setProperty('--center-color', handColor.lighten(.2));
    }
    dial.style.setProperty('--center-shadow', handColor.lighten(.2));
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'meter');
    }
  }

  firstUpdated(){
    this.initThresholds();
  }

  updated(changed) {
    super.updated?.(changed);
    if (!this.thresholds) {
      return;
    }
    const dial = this.shadowRoot?.querySelector('div.dial');
    if (dial && (dial !== this._styledDial || changed?.has('plain'))) {
      this.styleCenterCap();
    }
    this.setAttribute('aria-valuemin', String(this.min));
    this.setAttribute('aria-valuemax', String(this.max));
    const {hasValue, displayValue, label} = this;
    // role="meter" requires aria-valuenow; aria-valuetext is what gets announced
    this.setAttribute('aria-valuenow', String(hasValue ? this.numericValue : this.min));
    let valueText;
    if (hasValue) {
      valueText = label ? `${displayValue} ${label}` : displayValue;
    } else {
      valueText = label ? `No value for ${label}` : 'No value';
    }
    this.setAttribute('aria-valuetext', valueText);
    if (this.label) {
      this.setAttribute('aria-label', this.label);
    } else if (changed?.has('label')) {
      this.removeAttribute('aria-label');
    }
  }

  get ticks(){
    return this._ticks;
  }
  set ticks(v){
    this.tickAttr = v;
    if (!this.thresholds){
      return;
    }

    let ticks;
    let allowMinor = false;
    if (!v || v === 'thresholds'){
      ticks = this.thresholds.ticks;
      v = 'thresholds';
    }
    else if (isType.snum(v) || !String(v).includes(',')){
      ticks = [];
      let count = Number(v);
      if (count > 0) {
        // by index, so floating-point drift can't add a tick next to max
        const incr = this.spread / count;
        for (let i = 0; i < count - 1e-9; i++){
          ticks.push(cleanNumber(this.min + incr * i));
        }
        allowMinor = true;
      }
      ticks.push(this.max);
      ticks = Array.from(new Set(ticks));
    }
    else {
      ticks = v.split(',').map(t => Number(t)).filter(t => isFinite(t));
    }

    let minor = [];
    const mtCount = Number(this.minorTicks);
    if (allowMinor && isFinite(mtCount) && mtCount > 1){
      ticks.slice(0, ticks.length - 1).forEach((t, i) => {
        let next = ticks[i + 1];
        let spread = next - t;
        let incr = spread / mtCount;

        for (let m = 1; m < mtCount; m++){
          const mv = t + incr * m;
          minor.push({v: mv, d: this.val2Deg(mv)});
        }
      });

    }
    this._minor = minor;
    this._labelDecimals = labelDecimals(ticks);
    this._ticks = ticks.map(v => {
      const d = this.val2Deg(v);
      return {d, v};
    });

  }

  get minor(){
    return this._minor ?? [];
  }

  get min(){
    return this.thresholds?.dataItem.min;
  }
  get max(){
    return this.thresholds?.dataItem.max;
  }
  get effectiveVariant() {
    return normalizeVariant(this.variant);
  }
  get effectiveHand() {
    return HANDS.includes(this.hand) ? this.hand : GAUGE_VARIANTS[this.effectiveVariant].defaultHand;
  }
  get dimensions() {
    const {effectiveVariant: variant, size, width, height} = this;
    return resolveDimensions({variant, size, width, height});
  }
  get tickSize() {
    return px((9 + (this.dimensions.width / 33)).toFixed(1));
  }

  /** `value` as a finite number, or NaN when there is nothing to show. */
  get numericValue() {
    const {value} = this;
    if (value === null || value === undefined || value === '') {
      return NaN;
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : NaN;
  }
  get hasValue() {
    return !Number.isNaN(this.numericValue);
  }
  get displayValue() {
    if (!this.hasValue) {
      return NO_VALUE;
    }
    return Number(this.numericValue.toFixed(this.valuePrecision)).toLocaleString('en-US');
  }

  /** Position of a value on the scale, clamped to 0-1. */
  pct(v) {
    return Math.min(1, Math.max(0, (v - this.min) / this.spread));
  }
  get val2Deg() {
    return v => GAUGE_VARIANTS[this.effectiveVariant].val2Deg((v - this.min) / this.spread);
  }
  get spread(){
    return this.thresholds?.dataItem.spread;
  }

  get tickAt(){
    return i => {
      if (this.tickLabels){
        return this.tickLabels.split(',')[i];
      }
      let t = this.ticks[i];
      return t.v.toLocaleString(undefined, {maximumFractionDigits: this._labelDecimals});
    };
  }
  get valueColor(){
    const {thresholds, numericValue} = this;
    return thresholds.getColor(thresholds.dataItem.pctAtVal(numericValue));
  }
  render() {
    if (!this.thresholds){
      return html``;
    }
    return VARIANT_RENDERERS[this.effectiveVariant](this);
  }
}

/** Preferred custom element name. */
export class LiveGauge extends LitGauge {}

customElements.define('live-gauge', LiveGauge);
/** @deprecated Use <live-gauge>. Kept for backward compatibility. */
customElements.define('lit-gauge', class LitGaugeAlias extends LitGauge {});
