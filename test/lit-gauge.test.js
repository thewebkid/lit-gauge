import { html } from 'lit';
import { fixture, expect, waitUntil } from '@open-wc/testing';

import '../src/LitGauge.js';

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
