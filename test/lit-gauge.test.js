import { html } from 'lit';
import { fixture, expect, waitUntil } from '@open-wc/testing';

import {GAUGE_VARIANTS, getVariantAspect, resolveDimensions} from '../build.js';
import {arcGeometry} from '../src/variants/arc.js';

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
  it('draws an unrecognized variant as round', async () => {
    const el = await gauge('variant="nope" width="200"');
    expect($(el, '.outer-gauge')).to.exist;
    expect(hostSize(el)).to.deep.equal([200, 200]);
    expect($(el, '.hand').classList.contains('needle')).to.be.false;
  });

  it('keeps scale, value, label and ARIA while switching layouts', async () => {
    const el = await gauge('value="40" label="Volts" ticks="4" width="360"');
    const sizes = {round: 360, semi: 200, arc: 218, bar: 103, corner: 360};
    for (const [variant, height] of Object.entries(sizes)) {
      el.variant = variant;
      await el.updateComplete;
      expect(hostSize(el), variant).to.deep.equal([360, height]);
      expect(!!$(el, '.outer-gauge'), variant).to.equal(variant === 'round');
      expect(el.ticks.map(t => t.v), variant).to.deep.equal([0, 25, 50, 75, 100]);
      expect($(el, '.lbl').textContent, variant).to.include('40').and.include('Volts');
      expect(el.getAttribute('aria-valuetext'), variant).to.equal('40 Volts');
    }
  });

  it('switches through options.variant', async () => {
    const el = await gauge();
    el.options = {...scale, variant: 'bar', width: 350};
    await el.updateComplete;
    expect($(el, '.gauge-bar')).to.exist;
    expect(hostSize(el)).to.deep.equal([350, 100]);
  });

  it('recomputes ticks and restyles the cap across a round trip', async () => {
    const fresh = await gauge('ticks="4" minorTicks="2"');
    const el = await gauge('ticks="4" minorTicks="2" width="360"');
    expect(capColor(fresh)).to.not.equal('');

    el.variant = 'semi';
    await el.updateComplete;
    expect(el.ticks.map(t => t.d)).to.deep.equal([-90, -45, 0, 45, 90]);
    expect(el.minor.map(t => t.d)).to.deep.equal([-67.5, -22.5, 22.5, 67.5]);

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

const SVG_VARIANTS = ['semi', 'arc', 'bar', 'corner'];
const $$ = (el, selector) => [...el.shadowRoot.querySelectorAll(selector)];
const num = (node, name) => Number(node.getAttribute(name));
const pivotOf = el => [num($(el, '.pivot'), 'cx'), num($(el, '.pivot'), 'cy')];
const arcPivot = el => {
  const {cx, cy} = arcGeometry(el.dimensions);
  return [cx, cy];
};
/** [tip, tail] of a needle line or diamond polygon */
const pointerEnds = el => {
  const node = $(el, '.pointer');
  if (node.tagName === 'line') {
    return [[num(node, 'x2'), num(node, 'y2')], [num(node, 'x1'), num(node, 'y1')]];
  }
  const points = node.getAttribute('points').trim().split(/\s+/).map(p => p.split(',').map(Number));
  return [points[0], points[2]];
};
/** degrees clockwise from straight up */
const bearing = ([cx, cy], [x, y]) => Math.atan2(x - cx, cy - y) * 180 / Math.PI;
const setValue = async (el, value) => {
  el.value = value;
  await el.updateComplete;
};
const labelRotations = el => $$(el, '.mark-label')
  .map(t => Number(/rotate\(([-\d.]+)\)/.exec(t.parentNode.getAttribute('transform'))[1]));

describe('semi', () => {
  it('sweeps 180° from 9 o\'clock to 3 o\'clock', async () => {
    const el = await gauge('variant="semi" width="360"');
    for (const [value, deg] of [[0, -90], [50, 0], [100, 90], [140, 90], [-5, -90]]) {
      await setValue(el, value);
      expect(bearing(pivotOf(el), pointerEnds(el)[0]), value).to.be.closeTo(deg, .1);
    }
  });

  it('puts the readout beneath the diameter, inside the host', async () => {
    const el = await gauge('variant="semi" width="360" label="RPM"');
    const host = el.getBoundingClientRect();
    const readout = $(el, '.readout span').getBoundingClientRect();
    expect(readout.top - host.top).to.be.greaterThan(pivotOf(el)[1]);
    expect(readout.bottom).to.be.at.most(host.bottom);
  });

  it('fills the face with the dial background', async () => {
    const el = await gauge('variant="semi" style="--dial-background: rgb(1, 2, 3)"');
    expect(getComputedStyle($(el, '.face')).backgroundColor).to.equal('rgb(1, 2, 3)');
  });
});

describe('arc', () => {
  it('moves the needle 45° about an off-box pivot, staying inside the host', async () => {
    const el = await gauge('variant="arc" width="330"');
    const {width, height} = el.dimensions;
    expect(arcPivot(el)[1]).to.be.greaterThan(height * 1.9);
    expect($(el, '.pivot')).to.not.exist;

    for (const [value, deg] of [[0, -22.5], [50, 0], [100, 22.5]]) {
      await setValue(el, value);
      const [tip, tail] = pointerEnds(el);
      expect(bearing(arcPivot(el), tip), value).to.be.closeTo(deg, .1);
      expect(bearing(arcPivot(el), tail), value).to.be.closeTo(deg, .1);
      expect(tail[1], 'starts at the bottom edge').to.be.closeTo(height - 2, .1);
      for (const [x, y] of [tip, tail]) {
        expect(x).to.be.within(0, width);
        expect(y).to.be.within(0, height);
      }
    }
  });

  it('spans 45° with a chord of 80% of the width, without oversized elements', async () => {
    const el = await gauge('variant="arc" width="330"');
    const host = el.getBoundingClientRect();
    const band = $(el, '.band-segment').getBBox();
    expect(band.x).to.be.greaterThan(0);
    expect(band.width / 330).to.be.closeTo(.8, .03);
    for (const node of $$(el, '*:not(style)')) {
      const box = node.getBoundingClientRect();
      expect(box.width, node.tagName).to.be.at.most(host.width + 1);
      expect(box.height, node.tagName).to.be.at.most(host.height + 1);
    }
  });

  it('tilts tick labels to follow the curve', async () => {
    const el = await gauge('variant="arc" ticks="2"');
    expect(labelRotations(el)).to.deep.equal([-22.5, 0, 22.5]);
  });

  it('supports the custom ticks of a dB meter', async () => {
    const el = await mount(html`<live-gauge variant="arc" value="6" label="Db"
      scaleValues="-20,0,8" scaleColors="blue,red" ticks="-20,-10,0,3,5,8" minorTicks="0"></live-gauge>`);
    expect($$(el, '.mark-label').map(t => t.textContent)).to.deep.equal(['-20', '-10', '0', '3', '5', '8']);
    expect($$(el, '.mark')).to.have.length(6);
  });

  it('keeps the readout clear of, or painted over, the needle', async () => {
    const el = await gauge('variant="arc" width="330" label="Volts"');
    const readout = () => $(el, '.readout span').getBoundingClientRect();
    const needleXAt = y => {
      const host = el.getBoundingClientRect();
      const [[x2, y2], [x1, y1]] = pointerEnds(el);
      return host.left + x1 + (x2 - x1) * (y - host.top - y1) / (y2 - y1);
    };
    for (const value of [0, 100]) {
      await setValue(el, value);
      const {left, right, top, bottom} = readout();
      for (const y of [top, bottom]) {
        const x = needleXAt(y);
        expect(x < left || x > right, `value ${value}`).to.be.true;
      }
    }
    await setValue(el, 50);
    const {left, right, top, bottom} = readout();
    const hit = el.shadowRoot.elementFromPoint((left + right) / 2, (top + bottom) / 2);
    expect(hit.closest('.readout')).to.exist;
  });
});

describe('bar', () => {
  it('slides the marker left to right and clamps it', async () => {
    const el = await gauge('variant="bar" width="350"');
    const xs = [];
    for (const value of [-20, 0, 50, 100, 140]) {
      await setValue(el, value);
      xs.push(pointerEnds(el)[0][0]);
    }
    const [under, min, mid, max, over] = xs;
    expect(under).to.equal(min);
    expect(over).to.equal(max);
    expect(min).to.be.greaterThan(0);
    expect(mid).to.be.closeTo((min + max) / 2, .1);
    expect(max).to.be.lessThan(350);
  });

  it('honors ticks, minor ticks and labels, which stay upright', async () => {
    const el = await gauge('variant="bar" ticks="2" minorTicks="2" tickLabels="lo,mid,hi"');
    const labels = $$(el, '.mark-label');
    expect(labels.map(t => t.textContent)).to.deep.equal(['lo', 'mid', 'hi']);
    expect(labels.some(t => t.closest('[transform]'))).to.be.false;
    expect($$(el, '.mark:not(.minor)')).to.have.length(3);
    expect($$(el, '.mark.minor')).to.have.length(2);
  });
});

describe('corner', () => {
  it('pivots bottom-right and sweeps from 9 to 12 o\'clock', async () => {
    const el = await gauge('variant="corner" width="300"');
    const [cx, cy] = pivotOf(el);
    expect(cx).to.be.greaterThan(270);
    expect(cy).to.be.greaterThan(270);
    for (const [value, deg] of [[0, -90], [50, -45], [100, 0]]) {
      await setValue(el, value);
      expect(bearing([cx, cy], pointerEnds(el)[0]), value).to.be.closeTo(deg, .1);
    }
  });

  it('keeps the readout off the dial', async () => {
    const el = await gauge('variant="corner" width="300" value="100" label="Volts"');
    const host = el.getBoundingClientRect();
    const [cx, cy] = pivotOf(el);
    const {right, bottom} = $(el, '.readout span').getBoundingClientRect();
    expect(Math.hypot(cx - (right - host.left), cy - (bottom - host.top))).to.be.greaterThan(cx);
  });
});

describe('SVG variants: shared behavior', () => {
  it('never renders tick labels upside down', async () => {
    for (const variant of ['semi', 'arc', 'corner']) {
      const el = await gauge(`variant="${variant}"`);
      expect(labelRotations(el).every(d => Math.abs(d) <= 90), variant).to.be.true;
    }
  });

  it('uses a needle on arc and a diamond elsewhere, unless told otherwise', async () => {
    for (const variant of SVG_VARIANTS) {
      const fallback = variant === 'arc' ? 'needle' : 'diamond';
      for (const [hand, expected] of [['', fallback], ['needle', 'needle'], ['diamond', 'diamond'], ['arrow', fallback]]) {
        const el = await gauge(`variant="${variant}" hand="${hand}"`);
        expect($(el, '.pointer').classList.contains(expected), `${variant} ${hand}`).to.be.true;
      }
    }
  });

  it('draws one segment per threshold, or a gradient when fluid', async () => {
    for (const variant of SVG_VARIANTS) {
      const el = await mount(html`<live-gauge variant="${variant}"
        scaleValues="0,50,80,100" scaleColors="green,yellow,red"></live-gauge>`);
      expect($$(el, '.band-segment'), variant).to.have.length(3);
      el.fluidColors = true;
      await el.updateComplete;
      expect($$(el, '.band-segment').length, variant).to.be.greaterThan(30);
    }
  });

  it('redraws the band when the scale or size changes', async () => {
    const el = await gauge('variant="bar" width="200"');
    const path = () => $(el, '.band-segment').getAttribute('d');
    const before = path();
    el.width = 400;
    await el.updateComplete;
    expect(path()).to.not.equal(before);
    el.scaleColors = '#010203';
    await el.updateComplete;
    await el.updateComplete;
    expect(getComputedStyle($(el, '.band-segment')).stroke).to.equal('rgb(1, 2, 3)');
  });

  it('applies band, border, background, tick and hand tokens', async () => {
    for (const variant of SVG_VARIANTS) {
      const el = await gauge(`variant="${variant}" hand="needle" ticks="2" minorTicks="2" style="
        --band-width: 9px; --band-border-width: 3px; --band-border-color: rgb(1, 2, 3);
        --host-background: rgb(4, 5, 6); --tick-length: 7px; --tick-color: rgb(7, 8, 9);
        --hand-color: rgb(10, 11, 12); --needle-width: 4px"`);
      const css = selector => getComputedStyle($(el, selector));
      expect(css('.band-segment').strokeWidth, variant).to.equal('9px');
      expect(css('.band-edge').strokeWidth, variant).to.equal('15px');
      expect(css('.band-edge').stroke, variant).to.equal('rgb(1, 2, 3)');
      expect(css('.band-edge.cap').strokeDasharray, variant).to.include('3px');
      expect(css('.lg-box').backgroundColor, variant).to.equal('rgb(4, 5, 6)');
      expect(css('.mark').strokeDasharray, variant).to.include('7px');
      expect(css('.mark.minor').strokeDasharray, variant).to.include('3.5px');
      expect(css('.mark').stroke, variant).to.equal('rgb(7, 8, 9)');
      expect(css('.pointer').stroke, variant).to.equal('rgb(10, 11, 12)');
      expect(css('.pointer').strokeWidth, variant).to.equal('4px');
    }
  });

  it('moves tick labels outward with --tick-label-offset', async () => {
    const el = await gauge('variant="bar"');
    const top = () => $(el, '.mark-label').getBoundingClientRect().top;
    const before = top();
    el.style.setProperty('--tick-label-offset', '6px');
    expect(before - top()).to.be.closeTo(6, .5);
  });

  it('sizes and colors the pivot on semi and corner only', async () => {
    for (const variant of SVG_VARIANTS) {
      const el = await gauge(`variant="${variant}" style="--pivot-size: 30px; --pivot-color: rgb(1, 2, 3)"`);
      const pivot = $(el, '.pivot');
      if (variant === 'semi' || variant === 'corner') {
        expect(pivot.getBBox().width, variant).to.be.closeTo(30, .5);
        expect(getComputedStyle(pivot).fill, variant).to.equal('rgb(1, 2, 3)');
      } else {
        expect(pivot, variant).to.not.exist;
      }
    }
  });

  it('ignores plain and setDynamicOuterColor', async () => {
    const markup = el => el.shadowRoot.innerHTML.replace(/<!--.*?-->/g, '');
    for (const variant of SVG_VARIANTS) {
      const usual = await gauge(`variant="${variant}" value="40"`);
      const el = await gauge(`variant="${variant}" value="40" plain="true" setDynamicOuterColor="true"`);
      expect(markup(el), variant).to.equal(markup(usual));
    }
  });

  it('shows a placeholder without a pointer, and passes the a11y audit', async () => {
    for (const variant of SVG_VARIANTS) {
      const el = await gauge(`variant="${variant}" label="Volts" value="40"`);
      await expect(el).to.be.accessible();
      await setValue(el, undefined);
      expect($(el, '.pointer'), variant).to.not.exist;
      expect($(el, '.readout strong').textContent, variant).to.equal('--');
      await expect(el).to.be.accessible();
    }
  });

  it('bottom-aligns mixed variants on a line', async () => {
    const wrap = await fixture(html`<div style="width: 2000px">
      ${['round', ...SVG_VARIANTS].map(v => html`<live-gauge variant="${v}" width="200" label="x"></live-gauge>`)}
    </div>`);
    const gauges = await Promise.all([...wrap.querySelectorAll('live-gauge')].map(ready));
    const bottoms = gauges.map(el => Math.round(el.getBoundingClientRect().bottom));
    expect(new Set(bottoms).size, bottoms.join()).to.equal(1);
  });
});

describe('tick positions and labels', () => {
  const labels = el => [...el.shadowRoot.querySelectorAll('.tick.maj')].map(n => n.getAttribute('v'));

  for (const [max, ticks, expected] of [
    [1, 10, ['0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1']],
    [5, 10, ['0', '0.5', '1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5']],
    [100, 4, ['0', '25', '50', '75', '100']]
  ]) {
    it(`labels 0-${max} truthfully at valuePrecision 0`, async () => {
      const el = await ready(await fixture(html`
        <live-gauge scaleValues="0,${max}" scaleColors="#333" ticks="${ticks}" valuePrecision="0"></live-gauge>`));
      expect(labels(el)).to.deep.equal(expected);
      expect(el.ticks.map(t => t.v)).to.deep.equal(expected.map(Number));
    });
  }

  it('does not add a stray tick next to max through float drift', async () => {
    const el = await ready(await fixture(html`
      <live-gauge scaleValues="0,1" scaleColors="#333" ticks="10"></live-gauge>`));
    expect(el.ticks).to.have.length(11);
  });
});

describe('center cap theming', () => {
  const cap = el => el.shadowRoot.querySelector('div.dial').style.getPropertyValue('--center-color');

  it('follows --hand-color and --pivot-color changes without any property update', async () => {
    const el = await ready(await fixture(html`<live-gauge></live-gauge>`));
    const initial = cap(el);
    el.style.setProperty('--hand-color', '#ff0000');
    await waitUntil(() => cap(el) !== initial, 'cap follows the hand color');
    const red = cap(el);
    el.style.setProperty('--hand-color', '#0000ff');
    await waitUntil(() => cap(el) !== red, 'cap follows a second change');
    el.style.setProperty('--pivot-color', 'rgb(1, 2, 3)');
    await waitUntil(() => cap(el) === 'rgb(1, 2, 3)', 'cap follows the pivot color');
    el.style.removeProperty('--pivot-color');
    await waitUntil(() => cap(el) !== 'rgb(1, 2, 3)', 'cap returns to the hand color');
  });
});

describe('bad input', () => {
  for (const [name, prop, bad, good] of [
    ['a color count mismatch', 'scaleColors', 'red', '#333,#888'],
    ['unparseable values', 'scaleValues', '0,oops,100', '0,50,100']
  ]) {
    it(`recovers after ${name}`, async () => {
      const el = await ready(await fixture(html`
        <live-gauge scaleValues="0,50,100" scaleColors="#333,#888"></live-gauge>`));
      el[prop] = bad;
      await el.updateComplete;
      expect(el.hasErrors).to.be.true;
      el[prop] = good;
      await el.updateComplete;
      await el.updateComplete;
      expect(el.hasErrors).to.be.false;
      expect(el.shadowRoot.querySelector('.outer-gauge')).to.exist;
    });
  }
});

describe('small sizes', () => {
  const render = async (variant, width, extra = {}) => {
    const el = await ready(await fixture(html`<live-gauge></live-gauge>`));
    Object.assign(el, {variant, width, value: 40, scaleValues: '0,100', scaleColors: '#333', ticks: '10', ...extra});
    await el.updateComplete;
    await el.updateComplete;
    return el;
  };
  const texts = el => [...el.shadowRoot.querySelectorAll('.mark-label')].map(n => n.textContent.trim());

  it('thins labels by a regular stride, keeping both ends', async () => {
    const shown = texts(await render('bar', 175));
    expect(shown.length).to.be.lessThan(11);
    expect(shown[0]).to.equal('0');
    expect(shown[shown.length - 1]).to.equal('100');
  });

  it('keeps every label when there is room', async () => {
    for (const variant of ['semi', 'arc', 'bar', 'corner']) {
      expect(texts(await render(variant, 600)), variant).to.have.length(11);
    }
  });

  it('thins round labels only on a small dial', async () => {
    const shown = async width => [...(await render('round', width)).shadowRoot.querySelectorAll('.tick.maj')]
      .map(n => n.getAttribute('v')).filter(Boolean);
    expect(await shown(150)).to.have.length(11);
    const small = await shown(50);
    expect(small.length).to.be.lessThan(11);
    expect(small[0]).to.equal('0');
    expect(small[small.length - 1]).to.equal('100');
  });

  it('drops labels and enlarges the dial on a tiny semi', async () => {
    const el = await render('semi', 90);
    expect(texts(el)).to.have.length(0);
    expect(Number(el.shadowRoot.querySelector('.pivot').getAttribute('cy'))).to.be.greaterThan(28);
  });
});
