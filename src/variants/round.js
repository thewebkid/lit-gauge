import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import {px} from '../util.js';
import {fitLabels} from './shared.js';

const tickTransform = (d, flipped) => {
  if (flipped) {
    d = d > 0 ? 0 - d : Math.abs(d);
  }
  return `${flipped ? 'scale(-1, 1)' : ''} translateX(-100%) translateY(-50%) rotate(${d}deg)`;
};

const outerStyle = gauge => {
  const {width} = gauge.dimensions;
  const style = {
    height: px(width),
    width: px(width),
    padding: px((width / 40).toFixed(1))
  };
  if (gauge.setDynamicOuterColor && gauge.hasValue) {
    style['--outer-color'] = gauge.valueColor;
  }
  return style;
};

const tickClass = (gauge, i, maj) => ({
  flip: !i || (maj && i === gauge.ticks.length - 1),
  tick: true,
  maj, minor: !maj
});

const tickStyle = (gauge, t, i) => ({
  fontSize: gauge.tickSize,
  transform: tickTransform(t.d, !(i === 0 || i === gauge.ticks.length - 1))
});

const labelStyle = gauge => {
  const {valueColor, plain} = gauge;
  return {
    boxShadow: plain ? 'none' : `inset 0 -4px 8px ${valueColor}`,
    outline: plain ? `2px solid ${valueColor}` : 'none',
    paddingBottom: px(3),
    borderRadius: plain ? '.41em' : '.5em',
    fontSize: gauge.tickSize
  };
};

const dialGradient = gauge => {
  const stops = gauge.thresholds.scaledStops(gauge.min, gauge.max, .75, .125);
  const conic = 'conic-gradient(from 181deg, rgba(1,1,1,0) 12%,';
  return {background: `${conic} ${stops.join(', ')}, rgba(1,1,1,0) 88%)`};
};

const renderHand = gauge => {
  if (!gauge.hasValue) {
    return nothing;
  }
  const classes = {hand: true, needle: gauge.effectiveHand === 'needle'};
  const style = {transform: `rotate(${gauge.val2Deg(gauge.numericValue)}deg)`};
  return html`<div class=${classMap(classes)} style=${styleMap(style)}></div>`;
};

/** Below this width the dial can't carry every tick label. */
const CROWDED_WIDTH = 100;

/** Label per major tick; crowded ones are blanked on small dials. */
const tickLabelTexts = gauge => {
  const texts = gauge.ticks?.map((_, i) => gauge.tickAt(i) ?? '') ?? [];
  const {width} = gauge.dimensions;
  if (width >= CROWDED_WIDTH) {
    return texts;
  }
  const at = gauge.ticks.map(t => Math.abs(t.d - gauge.ticks[0].d) * Math.PI / 180 * width * .36);
  const shown = new Set(fitLabels(texts, at, parseFloat(gauge.tickSize)));
  return texts.map((text, i) => shown.has(i) ? text : '');
};

/** The 270° dial. */
export const renderRound = gauge => {
  const {ticks, minor, label, tickSize, plain} = gauge;
  const texts = tickLabelTexts(gauge);

  return html`
      <div class=${classMap({'outer-gauge': true, 'no-lighting': plain})} style=${styleMap(outerStyle(gauge))}>
        <div class="gauge-wrap">
          ${ticks?.map((t, i) => html`
            <div class="${classMap(tickClass(gauge, i, true))}" style="${styleMap(tickStyle(gauge, t, i))}" v="${texts[i]}"></div>`)}
          ${minor?.map((t, i) => html`
            <div class="${classMap(tickClass(gauge, i, false))}" style="${styleMap(tickStyle(gauge, t, i))}" v=""></div>`)}


          ${renderHand(gauge)}
          <span class="theme-probe" aria-hidden="true" @transitionend=${() => gauge.styleCenterCap()}></span>
          <div class="dial">
            <div class="color-band" style="${styleMap(dialGradient(gauge))}"></div>
            <div class="dial-border"></div>
            <div class="${classMap({lbl: true, plain: !label})}">
              <span style="${styleMap(labelStyle(gauge))}">
                <strong style="${styleMap({fontSize: tickSize})}">
                  ${gauge.displayValue}
                </strong><br>${label}

              </span>
        </div>
      </div>
    </div>
  </div>
    `;
};
