import {css} from 'lit';

/**
 * Styles for the SVG variants. Class names deliberately differ from the round
 * ones (.pointer vs .hand, .mark vs .tick) so round rules never match here.
 */
export const variantStyles = css`
  :host .lg-box {
    position: relative;
    height: 100%;
    width: 100%;
    background: var(--host-background);
  }
  :host .lg-box svg {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    overflow: visible;
  }

  :host .band-edge {
    fill: none;
    stroke: var(--band-border-color);
    stroke-width: calc(var(--band-width, var(--_band-width)) + 2 * var(--band-border-width));
  }
  :host .band-edge.cap {
    stroke-dasharray: var(--band-border-width) 100000px;
  }
  :host .band-segment {
    fill: none;
    stroke-width: var(--band-width, var(--_band-width));
  }

  :host .mark {
    --_length: var(--tick-length);
    stroke: var(--tick-color);
    stroke-width: 1px;
    stroke-dasharray: var(--_length) 100000px;
    stroke-dashoffset: calc(var(--_length) / 2 - var(--_reach));
  }
  :host .mark.minor {
    --_length: calc(var(--tick-length) / 2);
    stroke: var(--minor-tick-color, var(--tick-color));
    stroke-width: .7px;
  }
  :host .mark-label {
    fill: var(--tick-label-color);
    text-shadow: var(--tick-label-shadow);
    text-anchor: middle;
    transform: translateY(calc(-1 * var(--tick-label-offset)));
  }

  :host .pointer.diamond {
    fill: var(--hand-color);
    filter: drop-shadow(2px 4px 3px rgba(0, 0, 0, .5));
  }
  :host .pointer.needle {
    stroke: var(--hand-color);
    stroke-width: var(--needle-width);
  }
  :host .pivot {
    r: calc(var(--pivot-size) / 2);
    fill: var(--pivot-color, var(--hand-color));
    stroke: rgba(0, 0, 0, .55);
    stroke-width: 1px;
  }

  :host .face,
  :host .bezel {
    position: absolute;
  }
  :host .face {
    background-color: var(--dial-background);
    background-image: var(--dial-gradient);
  }
  :host .gauge-semi .face {
    border-radius: 50% 50% 0 0 / 100% 100% 0 0;
  }
  :host .gauge-corner .bezel {
    inset: 0;
    background-color: var(--outer-color);
  }
  :host .gauge-corner .face {
    border-radius: 100% 0 0 0;
    border: var(--dial-border-width) solid var(--dial-border-color);
    border-right: 0;
    border-bottom: 0;
    box-shadow: var(--dial-shadow);
  }

  :host .readout {
    position: absolute;
    text-align: center;
    white-space: nowrap;
    line-height: 1.2;
    color: var(--label-color);
  }
  :host .readout span {
    border-radius: .5em;
  }
  :host .readout strong {
    font-weight: 600;
  }
`;
