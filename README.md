# \<live-gauge> [![npm version](https://badge.fury.io/js/lit-gauge.svg)](https://badge.fury.io/js/lit-gauge) [![Tests](https://github.com/thewebkid/lit-gauge/actions/workflows/test.yml/badge.svg)](https://github.com/thewebkid/lit-gauge/actions/workflows/test.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
<img alt="Four Lit Gauge Implementation Examples" src="https://thewebkid.com/lit-gauges.png" width=600>

A snazzy gauge web component to visualize telemetry. Roll/style your own gauge at the link below:

[Live demo and configuration / style editor](https://thewebkid.com/modules/lit-gauge/)

Since this is a [Lit 3 web component](https://lit.dev/), this will work inside any SPA framework. Read the [React integration docs](https://lit.dev/docs/frameworks/react/). Framework-agnostic web components are the future!

> **Note:** The preferred custom element tag is `<live-gauge>`. `<lit-gauge>` remains registered for backward compatibility.

## Installation

```bash
npm i lit-gauge
```

`lit` is a peer dependency (`^3.0.0`). Install it alongside this package if your project does not already use Lit:

```bash
npm i lit
```

## Usage Examples
Here are examples using declarative inline attributes. These correspond to the gauges displayed in the screenshot. Styling examples are near the bottom of the readme.

```html
<script type="module">
  import {LiveGauge} from 'lit-gauge';
</script>
<live-gauge
  id="lg1" size="150"
  scaleValues="0,8,20,65,80,90,100"
  scaleColors="#0909FB,#5D73CB,#375a7f,#444,#777,#999"
  ticks="5" minorTicks="5"
  value="40" valuePrecision="1"
></live-gauge>

<live-gauge
  id="lg2" size="250"
  scaleColors="blue,aqua,green,yellow,red"
  fluidcolors="true" ticks="10" minorTicks="5"
  value="60" label="AMPS"
  valuePrecision="1"
></live-gauge>

<live-gauge
  id="lg3" size="250" fluidcolors="true"
  scaleValues="25000,40000,55000,65000,70000,75000"
  scaleColors="#000,#ccc,#D85F03,#a00,#ff7b7b"
  ticks="thresholds" value="60" label="RPM"
  tickLabels="25k,35k,45k,55k,65k,75k"
  valuePrecision="0" setDynamicOuterColor="true"
></live-gauge>

<live-gauge
  id="lg4" size="200"
  scaleValues="0,5,20,65,80,90,100"
  scaleColors="#0909FB,#6BA1FF,#375a7f,#444,#777,#999"
  plain="true" ticks="5" minorTicks="5"
  value="40" valuePrecision="1"
></live-gauge>
```
## Usage with single options object
```html
<live-gauge></live-gauge>
<script type='module'>
  import {LiveGauge} from 'lit-gauge';

  let g = document.querySelector('live-gauge');
  g.options = {
    scaleValues: [50, 60, 70, 115, 130, 150],
    scaleColors: ['midnightblue','blue','green','yellow','rgba(255,0,0,1)'],
    ticks: 10, minorTicks: 5,
    fluidColors: false, plain: true,
    valuePrecision: 1
  }
</script>
```
## Variants
Set `variant` to change the layout. All variants share the same scale, tick, value and ARIA attributes.

| `variant` | Layout | Width : height | Default `hand` |
| --- | --- | --- | --- |
| `round` (default) | 270° dial | 1 : 1 | `diamond` |
| `semi` | 180° filled semicircle, readout beneath | 1.8 : 1 | `diamond` |
| `arc` | shallow 45° band with a long needle | 1.65 : 1 | `needle` |
| `bar` | horizontal strip with a sliding marker | 3.5 : 1 | `diamond` |
| `corner` | 90° quarter dial pivoting bottom-right | 1 : 1 | `diamond` |

```html
<live-gauge variant="semi" width="360" value="68" label="RPM" ticks="5"></live-gauge>

<!-- a dB meter -->
<live-gauge
  id="db" variant="arc" width="420" value="6" label="Db"
  scaleValues="-20,-14,-10,0,3,5,8" scaleColors="#111,#0a4a7a,#0a8a8a,#2a3,#ff0,#f30"
  fluidcolors="true" ticks="-20,-10,0,3,5,8" minorTicks="0"
></live-gauge>
<style>
  #db {
    --host-background: radial-gradient(circle at 50% 108%, #67a9c0, #14465a 42%, #0b1218);
    --label-bg: #0d2430;
  }
</style>
```

The `semi`, `arc` and `bar` variants have a transparent background and white tick labels by default. On a light page, set `--tick-label-color` or `--host-background`.

Ratios and sizing helpers are exported so layout code can stay in step with the component:

```js
import {GAUGE_VARIANTS, getVariantAspect, resolveDimensions} from 'lit-gauge';

getVariantAspect('semi'); // 1.8
resolveDimensions({variant: 'bar', height: 100}); // {width: 350, height: 100}
GAUGE_VARIANTS.arc.defaultHand; // 'needle'
```

## Attributes
- **variant**: _String_ - `round` (default), `semi`, `arc`, `bar` or `corner`. Anything else renders as `round`.
- **hand**: _String_ - `diamond` or `needle`. Omit it to use the variant's default.
- **size**: _Number_ - Sets the width of the component; the height follows the variant's ratio. Defaults to 300. It starts to look bad below 150px.
- **width**: _Number_ - Width in pixels. Wins over `height` and `size`.
- **height**: _Number_ - Height in pixels; the width follows the ratio. Wins over `size`.
- **scaleValues**: _String_ - `(scaleValues="0,10,50,90,100")` Sets the value ranges that will correspond with the color thresholds.
- **scaleColors**: _String_ - `(scaleColors="#333,green,yellow,red")` Sets the colors that fill each value range. Must be exactly one value less than the scaleValues attrib. If you set a `scaleValue=0,10,20,30` then you have created 3 ranges (thresholds) that require a color. scaleColors=#333,#888,#ccc would set 0-10 to #333, 10-20 to #888, and 20-30 to #ccc. Use any valid css color string for each value.
- **fluidColors**: _Boolean_ - Shows a fluid gradient instead of hard stops for the color ranges.
- **ticks**: _String_ - `(ticks="10")` Accepts either a numeric divisor (represents the total count of ranges created by the tick marks), or a csv value string representing custom value positions to place ticks (minor ticks will be disabled). Optionally you can enter `ticks="thresholds"` to place ticks on the scaleValues attrib values. The tick mark total will be one greater than the value you enter since the ranges are bounded on both sizes by marks.
- **minorTicks**: _Number_ - `(minorTicks="5")` Available only when ticks is a numeric value. Subdivides each tick range by the specified value.
- **tickLabels**: _String_ - `(tickLabels="0%,20%,50%,100%")`Override the generated numeric tick values with a CSV string. Labels that would collide are thinned (both ends are kept). On very small `semi` and `corner` gauges they are omitted so the dial stays legible.
- **value**: _Number_ - `(value=runtimeValue)` The runtime value that positions the needle and sets the runtime color value. The needle stops at the ends of the scale while the readout shows the actual number. A missing or non-numeric value shows `--` with no needle. Vue turns `null`/`undefined` into `0` when binding to a numeric property, so bind `NaN` for a missing value: `:value="reading ?? NaN"`.
- **label**: _String_ - `(label="Volts")` The runtime label to display below the value. If unspecified, the value moves upwards. This should be a short, succinct label.
- **plain**: _Boolean_ - Overrides the lighted glassy appearance. Uses a flat look. You can also do this with the css variables shown below. `round` only.
- **setDynamicOuterColor**: _Boolean_ - Colors the outer ring to match the current value. `round` only.
- **valuePrecision** _Int_ - For readability the label displays value.toFixed(decimalPrecision). If you have a suggestion for large numbers, please open an issue and share!


## Accessibility
The host element exposes `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-valuetext`. When `label` is set it is also used as `aria-label`. With no value, `aria-valuenow` is set to the minimum (the role requires it) and `aria-valuetext` says "No value".

## Styling
CSS vars to set custom colors and appearance. Below are the default values. Use the [online editor](https://thewebkid.com/modules/lit-gauge/) to generate your own theme.
```html
<style>
live-gauge, lit-gauge{
  --font-fam: Roboto, -apple-system, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif;
  --outer-color:#444;//this is the outermost background ring
  /*outer-lighting is the lighting effect on the outer band. Uses a conic semi-opaque gradient overlay.*/
  --outer-lighting-effect:conic-gradient(from 180deg at 50.0% 50.0%,
    rgba(0,0,0,0) 98.00deg,
    rgba(255,255,255,0.3) 103.00deg,
    rgba(255,255,255,0.5) 180.00deg,
    rgba(255,255,255,0.3) 257.00deg,
    rgba(0,0,0,0) 265.00deg
  );

  /* styles for the label at the bottom center*/
  --label-bg: #000; /*  the label that shows the current value inside*/
  --label-color:#fff; /*  font color of the label*/
  --label-min-width:3em; /*  customize to your value so the container does not jiggle when updating the value*/

  /*  ticks/label styles*/
  --tick-color:#fff; /* the tick line color*/
  --tick-label-color:#fff;/*  the outer numeric tick label colors*/
  --tick-label-shadow:0 1px 1px black;/* shadow to apply to the tick-labels to enhance visibility*/

  /* dial styles*/
  --dial-background:rgb(22,22,22);/* the main inner color*/
  --dial-gradient:none;/* you can play with gradients to create your own lighting effect*/
  --dial-shadow: 0 0 1em .25em rgba(122,122,122,.8), inset 0 0 2em #bbb;/* used to enhance the space between the color thresholds.*/
  --dial-border-width: 1px;/* the dial border is where the outer ring meets the color threshold bands*/
  --dial-border-color:#111;
  --hand-color: #ddd; /* the needle color*/
}
</style>
```

### Shared and variant tokens

| Property | Default | Applies to |
| --- | --- | --- |
| `--font-fam` | Roboto stack | all |
| `--hand-color` | `#ddd` | all |
| `--needle-width` | `2px` | all, when the hand is a needle |
| `--pivot-color` | follows `--hand-color` | `round`, `semi`, `corner` |
| `--pivot-size` | `8%` | `round`, `semi`, `corner` |
| `--tick-color` | `#fff` | all |
| `--tick-length` | `5%` | all |
| `--minor-tick-color` | follows `--tick-color` | all |
| `--tick-label-color` | `#fff` | all |
| `--tick-label-shadow` | `0 1px 1px black` | all |
| `--tick-label-offset` | `0px` | all |
| `--label-color`, `--label-bg`, `--label-min-width` | `#fff`, `#000`, `3em` | all |
| `--band-width` | scales with the gauge | `semi`, `arc`, `bar`, `corner` |
| `--band-border-color` | `rgba(255,255,255,.65)` | `semi`, `arc`, `bar`, `corner` |
| `--band-border-width` | `1px` | `semi`, `arc`, `bar`, `corner` |
| `--host-background` | `transparent` | `semi`, `arc`, `bar`, `corner` |
| `--dial-background`, `--dial-gradient` | see above | `round`, `semi`, `corner` |
| `--dial-shadow`, `--dial-border-*` | see above | `round`, `corner` |
| `--outer-color` | `#444` | `round`, `corner` |
| `--outer-lighting-effect` | see above | `round` |

Properties that don't apply to the active variant are ignored.

## Styling examples
These are the styles used to create the example screenshot in sequence
```html
<link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Mina&family=Jost&family=Outfit&family=Kalam">
<style>
    #lg1{
      --outer-color: #000;
      --hand-color: white;
      --dial-background: black;
    }
    #lg2{
      --font-fam: Jost;
      --hand-color: #ccc;
      --dial-background: black;
      --dial-shadow:none;
    }
    #lg3{
      --font-fam: Mina;
      --outer-color: #400;
      --dial-background: black;
      --dial-gradient: radial-gradient(200px at 50.0% 10.0%,
        rgba(55, 55, 55, 1) 15%,
        rgba(0, 0, 0, 1) 70%,
        rgba(0, 0, 0, 0) 100%
      );
      --hand-color: #B4080E;
      --dial-border-width: 2px;
      --tick-label-shadow: 0 1px 2px black;
      --dial-shadow: inset 0 -10px 30px #444;
    }
    #lg4{
      --font-fam: Kalam;
      --outer-color: transparent;
      --label-color: black;
      --dial-background: #fff;
      --dial-shadow: none;
      --tick-color: black;
      --tick-label-color: white;
      --hand-color: #333;
      --tick-label-shadow: 0 1px 1px black;
      --label-bg: #ccc;
    }
  </style>
```

## Run local
Uses Vite. Requires Node 20+.
```bash
git clone https://github.com/thewebkid/lit-gauge.git
cd ./lit-gauge
npm i
npm run dev
```

## Test
```bash
npm test
```
