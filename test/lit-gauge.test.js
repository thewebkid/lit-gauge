import { html } from 'lit';
import { fixture, expect, waitUntil } from '@open-wc/testing';

import {GAUGE_VARIANTS, getVariantAspect, resolveDimensions} from '../build.js';
import {VARIANT_RENDERERS} from '../src/variants/registry.js';

const ready = async el => {
  await waitUntil(() => el.thresholds, 'thresholds should initialize');
  await el.updateComplete;
  return el;
};

describe('LitGauge / LiveGauge', () => {
  it('registers both live-gauge and lit-gauge for backward compatibility', () => {
    expect(customElements.get('live-gauge')).to.exist;
    expect(customElements.get('lit-gauge')).to.exist;
  });

  it('renders with default size, value, and scale', async () => {
    const el = await ready(await fixture(html`<live-gauge></live-gauge>`));

    expect(el.size).to.equal(300);
    expect(el.value).to.equal(0);
    expect(el.valuePrecision).to.equal(0);
    expect(el.min).to.equal(0);
    expect(el.max).to.equal(100);
    expect(el.spread).to.equal(100);
    expect(el.shadowRoot.querySelector('.outer-gauge')).to.exist;
  });

  it('parses scaleValues and scaleColors into thresholds', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge
          scaleValues="0,10,20,30"
          scaleColors="#333,#888,#ccc"
        ></live-gauge>
      `)
    );

    expect(el.min).to.equal(0);
    expect(el.max).to.equal(30);
    expect(el.spread).to.equal(30);
    expect(el.hasErrors).to.be.false;
    expect(el.thresholds.colors).to.have.length(3);
  });

  it('records an error when scaleColors length is wrong', async () => {
    const el = await fixture(html`
      <live-gauge
        scaleValues="0,10,20,30"
        scaleColors="#333,#888"
      ></live-gauge>
    `);
    await el.updateComplete;
    // firstUpdated runs initThresholds; mismatched lengths should error
    await waitUntil(() => el.hasErrors, 'should report scale error');

    expect(el.errors.length).to.be.greaterThan(0);
  });

  it('generates numeric ticks and minor ticks', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge
          scaleValues="0,100"
          scaleColors="#333"
          ticks="10"
          minorTicks="2"
        ></live-gauge>
      `)
    );

    // divisor 10 creates 11 marks (0..100 inclusive)
    expect(el.ticks).to.have.length(11);
    expect(el.ticks[0].v).to.equal(0);
    expect(el.ticks[el.ticks.length - 1].v).to.equal(100);
    // 10 ranges × (2 - 1) minor marks each = 10 minor ticks
    expect(el.minor).to.have.length(10);
  });

  it('places ticks on thresholds when ticks="thresholds"', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge
          scaleValues="0,25,50,75,100"
          scaleColors="blue,green,yellow,red"
          ticks="thresholds"
        ></live-gauge>
      `)
    );

    expect(el.ticks.map(t => t.v)).to.deep.equal([0, 25, 50, 75, 100]);
    expect(el.minor).to.have.length(0);
  });

  it('maps values to degrees within the gauge arc', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge scaleValues="0,100" scaleColors="#333"></live-gauge>
      `)
    );

    const atMin = el.val2Deg(0);
    const atMid = el.val2Deg(50);
    const atMax = el.val2Deg(100);

    // Arc is 270° centered, offset by -136
    expect(atMin).to.be.closeTo(134, 1);
    expect(atMax).to.be.closeTo(-136, 1);
    expect(atMid).to.be.closeTo(-1, 2);
    expect(atMin).to.be.greaterThan(atMid);
    expect(atMid).to.be.greaterThan(atMax);
  });

  it('merges an options object onto the element', async function () {
    this.timeout(5000);
    const el = await ready(await fixture(html`<live-gauge></live-gauge>`));

    el.options = {
      scaleValues: [50, 60, 70, 115, 130, 150],
      scaleColors: ['midnightblue', 'blue', 'green', 'yellow', 'red'],
      ticks: 5,
      minorTicks: 2,
      valuePrecision: 1,
      label: 'RPM',
      value: 90,
    };
    await el.updateComplete;
    // Setting props inside willUpdate schedules a follow-up update.
    await el.updateComplete;

    expect(el.min).to.equal(50);
    expect(el.max).to.equal(150);
    expect(el.label).to.equal('RPM');
    expect(el.value).to.equal(90);
    expect(el.valuePrecision).to.equal(1);
  });

  it('renders the formatted value and label', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge
          value="42.56"
          valuePrecision="1"
          label="AMPS"
        ></live-gauge>
      `)
    );

    const strong = el.shadowRoot.querySelector('.lbl strong');
    expect(strong.textContent.trim()).to.equal('42.6');
    expect(el.shadowRoot.querySelector('.lbl').textContent).to.include('AMPS');
  });

  it('exposes meter ARIA semantics on the host', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge
          scaleValues="0,100"
          scaleColors="#333"
          value="40"
          label="Volts"
        ></live-gauge>
      `)
    );

    expect(el.getAttribute('role')).to.equal('meter');
    expect(el.getAttribute('aria-valuemin')).to.equal('0');
    expect(el.getAttribute('aria-valuemax')).to.equal('100');
    expect(el.getAttribute('aria-valuenow')).to.equal('40');
    expect(el.getAttribute('aria-label')).to.equal('Volts');
    expect(el.getAttribute('aria-valuetext')).to.equal('40 Volts');
  });

  it('still works when constructed as lit-gauge', async () => {
    const el = await ready(await fixture(html`<lit-gauge value="15"></lit-gauge>`));
    expect(el.value).to.equal(15);
    expect(el.getAttribute('role')).to.equal('meter');
  });

  it('passes the a11y audit', async () => {
    const el = await ready(
      await fixture(html`
        <live-gauge value="40" label="Volts"></live-gauge>
      `)
    );

    await expect(el).to.be.accessible();
  });
});

const scale = {scaleValues: '0,100', scaleColors: '#333'};
const mount = async (markup) => ready(await fixture(markup));
const gauge = (attrs = '') => mount(`<live-gauge scaleValues="0,100" scaleColors="#333" ${attrs}></live-gauge>`);
const $ = (el, selector) => el.shadowRoot.querySelector(selector);
const tickAngles = el => [...el.ticks, ...el.minor].map(t => t.d);
const capColor = el => $(el, 'div.dial').style.getPropertyValue('--center-color');
const hostSize = el => [el.offsetWidth, el.offsetHeight];

describe('variant registry', () => {
  it('locks an aspect ratio and default hand per variant', () => {
    expect(Object.keys(GAUGE_VARIANTS)).to.deep.equal(['round', 'semi', 'arc', 'bar', 'corner']);
    expect(Object.keys(GAUGE_VARIANTS).map(getVariantAspect)).to.deep.equal([1, 1.8, 1.65, 3.5, 1]);
    expect(Object.values(GAUGE_VARIANTS).map(v => v.defaultHand))
      .to.deep.equal(['diamond', 'diamond', 'needle', 'diamond', 'diamond']);
    expect(getVariantAspect('nope')).to.equal(1);
  });

  it('maps a 0-1 position to each variant angle range, clamped', () => {
    for (const {angleRange: [from, to], val2Deg} of Object.values(GAUGE_VARIANTS)) {
      expect(val2Deg(0)).to.equal(from);
      expect(val2Deg(1)).to.equal(to);
      expect(val2Deg(-1)).to.equal(from);
      expect(val2Deg(2)).to.equal(to);
    }
    expect(GAUGE_VARIANTS.arc.sweepDeg).to.equal(45);
  });

  it('resolves dimensions with width over height over size', () => {
    expect(resolveDimensions({variant: 'semi', width: 360, height: 360, size: 100}))
      .to.deep.equal({width: 360, height: 200});
    expect(resolveDimensions({variant: 'bar', height: 100, size: 999}))
      .to.deep.equal({width: 350, height: 100});
    expect(resolveDimensions({variant: 'corner', size: 250})).to.deep.equal({width: 250, height: 250});
    expect(resolveDimensions()).to.deep.equal({width: 300, height: 300});
  });

  it('skips invalid dimensions', () => {
    for (const width of [-5, 0, NaN, Infinity, 'abc', null]) {
      expect(resolveDimensions({width, height: 120})).to.deep.equal({width: 120, height: 120});
    }
    expect(resolveDimensions({size: -1})).to.deep.equal({width: 300, height: 300});
  });
});

describe('round: hand style', () => {
  it('defaults to the diamond hand, including for unrecognized values', async () => {
    for (const attrs of ['', 'hand="diamond"', 'hand="arrow"']) {
      const el = await gauge(attrs);
      expect($(el, '.hand').classList.contains('needle'), attrs).to.be.false;
      expect(getComputedStyle($(el, '.hand')).clipPath).to.include('polygon');
    }
  });

  it('draws a thin needle sized by --needle-width', async () => {
    const el = await gauge('hand="needle"');
    const style = getComputedStyle($(el, '.hand'));
    expect(style.width).to.equal('2px');
    expect(style.clipPath).to.equal('none');

    el.style.setProperty('--needle-width', '5px');
    expect(style.width).to.equal('5px');
  });

  it('accepts hand through options', async () => {
    const el = await gauge();
    el.options = {...scale, hand: 'needle'};
    await el.updateComplete;
    expect($(el, '.hand').classList.contains('needle')).to.be.true;
  });
});

describe('host sizing', () => {
  it('is an inline-block sized from size', async () => {
    const el = await gauge('size="250"');
    expect(getComputedStyle(el).display).to.equal('inline-block');
    expect(hostSize(el)).to.deep.equal([250, 250]);
  });

  it('prefers width, then height, and ignores invalid values', async () => {
    expect(hostSize(await gauge('width="200" height="120"'))).to.deep.equal([200, 200]);
    expect(hostSize(await gauge('height="120"'))).to.deep.equal([120, 120]);
    expect(hostSize(await gauge('width="abc" height="120"'))).to.deep.equal([120, 120]);
    expect(hostSize(await gauge('width="-5"'))).to.deep.equal([300, 300]);
  });

  it('follows later changes and options, scaling tick type with it', async () => {
    const el = await gauge('size="150"');
    el.width = 330;
    await el.updateComplete;
    expect(hostSize(el)).to.deep.equal([330, 330]);
    expect($(el, '.tick').style.fontSize).to.equal('19px');

    el.options = {...scale, width: 200};
    await el.updateComplete;
    expect(hostSize(el)).to.deep.equal([200, 200]);
  });

  it('lets page styles override the size', async () => {
    const wrap = await fixture(html`<div>
      <style>live-gauge.small { width: 100px; height: 100px; }</style>
      <live-gauge class="small"></live-gauge>
    </div>`);
    const el = await ready(wrap.querySelector('live-gauge'));
    expect(hostSize(el)).to.deep.equal([100, 100]);
  });

  it('bottom-aligns mixed sizes on a line', async () => {
    const wrap = await fixture(html`<div>
      <live-gauge size="150"></live-gauge><live-gauge size="250"></live-gauge>
    </div>`);
    const [small, large] = await Promise.all([...wrap.querySelectorAll('live-gauge')].map(ready));
    const bottom = el => el.shadowRoot.querySelector('.outer-gauge').getBoundingClientRect().bottom;
    expect(bottom(small)).to.equal(bottom(large));
  });

  it('still honors the hidden attribute', async () => {
    const el = await gauge('hidden');
    expect(getComputedStyle(el).display).to.equal('none');
  });
});

describe('round: CSS custom properties', () => {
  const tickHeight = (el, selector) => parseFloat(getComputedStyle($(el, selector), '::after').height);
  const capWidth = el => getComputedStyle($(el, 'div.dial'), '::before').width;

  it('keeps the previous defaults', async () => {
    const el = await gauge('ticks="2" minorTicks="2"');
    const wrapHeight = parseFloat(getComputedStyle($(el, '.tick')).height);
    expect(tickHeight(el, '.tick.maj')).to.be.closeTo(wrapHeight * .05, .5);
    expect(tickHeight(el, '.tick.minor')).to.be.closeTo(wrapHeight * .025, .5);
    expect(getComputedStyle($(el, '.tick.minor'), '::after').backgroundColor).to.equal('rgb(255, 255, 255)');
    expect(parseFloat(capWidth(el))).to.be.closeTo($(el, 'div.dial').clientWidth * .08, .5);
  });

  it('applies tick and pivot tokens', async () => {
    const el = await gauge(`ticks="2" minorTicks="2" style="
      --tick-length: 20px; --minor-tick-color: rgb(1, 2, 3); --pivot-size: 30px; --pivot-color: rgb(4, 5, 6)"`);
    expect(tickHeight(el, '.tick.maj')).to.equal(20);
    expect(tickHeight(el, '.tick.minor')).to.equal(10);
    expect(getComputedStyle($(el, '.tick.minor'), '::after').backgroundColor).to.equal('rgb(1, 2, 3)');
    expect(capWidth(el)).to.equal('30px');
    const cap = getComputedStyle($(el, 'div.dial'), '::before');
    expect(cap.backgroundColor).to.equal('rgb(4, 5, 6)');
    expect(cap.backgroundImage).to.equal('none');
  });

  it('offsets tick labels outward', async () => {
    const el = await gauge();
    const bottom = () => parseFloat(getComputedStyle($(el, '.tick'), '::before').bottom);
    const before = bottom();
    el.style.setProperty('--tick-label-offset', '6px');
    expect(bottom() - before).to.be.closeTo(6, .1);
  });
});

describe('variant changes', () => {
  afterEach(() => delete VARIANT_RENDERERS.semi);

  it('draws variants without a renderer as round', async () => {
    for (const variant of ['semi', 'arc', 'bar', 'corner', 'nope']) {
      const el = await gauge(`variant="${variant}" width="200"`);
      expect($(el, '.outer-gauge'), variant).to.exist;
      expect(hostSize(el)).to.deep.equal([200, 200]);
      expect($(el, '.hand').classList.contains('needle')).to.be.false;
    }
  });

  it('recomputes ticks and restyles the cap across a round trip', async () => {
    // stand-in for the Phase 2 renderer
    VARIANT_RENDERERS.semi = () => html`<div class="stub"></div>`;
    const fresh = await gauge('ticks="4" minorTicks="2"');
    const el = await gauge('ticks="4" minorTicks="2" width="360"');
    expect(capColor(fresh)).to.not.equal('');

    el.variant = 'semi';
    await el.updateComplete;
    expect($(el, '.stub')).to.exist;
    expect(el.ticks.map(t => t.d)).to.deep.equal([-90, -45, 0, 45, 90]);
    expect(el.minor.map(t => t.d)).to.deep.equal([-67.5, -22.5, 22.5, 67.5]);
    expect(hostSize(el)).to.deep.equal([360, 200]);

    el.variant = 'round';
    await el.updateComplete;
    expect(tickAngles(el)).to.deep.equal(tickAngles(fresh));
    expect(capColor(el)).to.equal(capColor(fresh));
    expect(hostSize(el)).to.deep.equal([360, 360]);
  });
});

describe('value domain', () => {
  it('clamps the hand but reads out the actual value', async () => {
    const el = await gauge('value="140"');
    expect($(el, '.hand').style.transform).to.equal('rotate(-136deg)');
    expect($(el, '.lbl strong').textContent.trim()).to.equal('140');
    expect(el.getAttribute('aria-valuenow')).to.equal('140');
  });

  for (const [name, value] of [['undefined', undefined], ['null', null], ['NaN', NaN]]) {
    it(`shows a placeholder and no hand when value is ${name}`, async () => {
      const el = await gauge('value="40" label="Volts" setDynamicOuterColor="true"');
      el.value = value;
      await el.updateComplete;

      expect($(el, '.hand')).to.not.exist;
      expect($(el, '.lbl strong').textContent.trim()).to.equal('--');
      expect(el.getAttribute('aria-valuenow')).to.equal('0');
      expect(el.getAttribute('aria-valuetext')).to.equal('No value for Volts');
      await expect(el).to.be.accessible();

      el.value = 25;
      await el.updateComplete;
      expect($(el, '.hand')).to.exist;
      expect(el.getAttribute('aria-valuetext')).to.equal('25 Volts');
    });
  }

  it('treats a non-numeric attribute as missing', async () => {
    const el = await gauge('value="abc"');
    expect($(el, '.hand')).to.not.exist;
    expect(el.getAttribute('aria-valuetext')).to.equal('No value');
  });
});
