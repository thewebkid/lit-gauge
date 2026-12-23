import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import {px} from '../util.js';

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

/** The 270° dial. */
export const renderRound = gauge => {
  const {ticks, minor, tickAt, label, tickSize, plain} = gauge;

  return html`
      <div class=${classMap({'outer-gauge': true, 'no-lighting': plain})} style=${styleMap(outerStyle(gauge))}>
        <div class="gauge-wrap">
          ${ticks?.map((t, i) => html`
            <div class="${classMap(tickClass(gauge, i, true))}" style="${styleMap(tickStyle(gauge, t, i))}" v="${tickAt(i)}"></div>`)}
          ${minor?.map((t, i) => html`
            <div class="${classMap(tickClass(gauge, i, false))}" style="${styleMap(tickStyle(gauge, t, i))}" v=""></div>`)}


          ${renderHand(gauge)}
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
