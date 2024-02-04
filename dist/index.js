var V = Object.defineProperty;
var q = (a, t, e) => t in a ? V(a, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : a[t] = e;
var B = (a, t, e) => (q(a, typeof t != "symbol" ? t + "" : t, e), e);
import { css as U, LitElement as R, html as v } from "lit";
import { classMap as M } from "lit/directives/class-map.js";
import { styleMap as x } from "lit/directives/style-map.js";
const G = U`
  :host {
    --font-fam:  Roboto, -apple-system, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
    --outer-color:#444;
    --hand-color: #ddd;
    --outer-lighting-effect:conic-gradient(from 180deg at 50.0% 50.0%,
      rgba(0,0,0,0) 98.00deg,
      rgba(255,255,255,0.3) 103.00deg,
      rgba(255,255,255,0.5) 180.00deg,
      rgba(255,255,255,0.3) 257.00deg,
      rgba(0,0,0,0) 265.00deg
    );
    --label-bg: #000;
    --label-color:#fff;
    --tick-color:#fff;
    --tick-label-color:#fff;
    --tick-label-shadow: 0 1px 1px black;
    --dial-background:rgb(22,22,22);
    --dial-gradient:none;
    --dial-shadow: 0 0 1em .25em rgba(122,122,122,.8), inset 0 0 2em #bbb;
    --dial-border-width: 1px;
    --dial-border-color:#111;
    --label-min-width:3em;
  }
  :host *{
    box-sizing: border-box;
    font-family: var(--font-fam);
    font-weight: 400;
  }
  :host .outer-gauge {
    background: transparent;
    border: none;
    box-shadow: none;
    display: inline-block;
    border-radius: 50%;
  }
  :host .outer-gauge.no-lighting  .gauge-wrap{
    background-image:none;
  }
  :host .outer-gauge .gauge-wrap {
    color:white;
    transform: scale(-1, 1);
    position: relative;
    height: 100%;
    width: 100%;
    border-radius: 50%;
    padding: 10%;
    background-color: var(--outer-color);
    background-image: var(--outer-lighting-effect);
  }
  :host .hand {
    background: var(--hand-color);
    height: 65%;
    left: 47.5%;
    position: absolute;
    top: 5%;
    transform-origin: 50% 69%;
    width: 5%;
    z-index: 12;
    clip-path: polygon(50% 0, 100% 95%, 50% 100%, 0 95%, 50% 0);
    box-shadow: 2px 10px 2px #333;
  }
  :host .tick {
    width: 0px;
    height: 100%;
    font-weight: 100;
    top: 50%;
    left: 50%;
    position: absolute;
    z-index: 11;
  }
  :host .tick:before {
    line-height:.5;
    content: attr(v);
    position: absolute;
    height: 5%;
    bottom: 91%;
    text-align: center;
    width: 80px;
    margin-left: -40px;
    vertical-align: text-bottom;
    display: inline-block;
    text-shadow:var(--tick-label-shadow);
    color:var(--tick-label-color);
  }
  :host .tick.flip:before {
    transform: scale(1, -1);
    bottom:92.5%;
  }
  :host .tick:after {
    content: '';
    position: absolute;
    background-color: var(--tick-color);
    width: 1px;
    height: 5%;
    bottom: 80%;
  }
  :host .tick.minor:after {
    width: .7px;
    height: 2.5%;
    bottom: 82.2%;
  }
  :host div.dial {
    position: relative;
    border-radius: 50%;
    height: 100%;
    width: 100%;
    border-style:solid;
    border-width:var(--dial-border-width);
    border-color:var(--dial-border-color);
    box-shadow: var(--dial-shadow);
    background-color: var(--dial-background);
    --center-gradient:radial-gradient(ellipse at center,
      rgba(0, 0, 0, .7) 0%,
      rgba(0, 0, 0, 1) 18%,
      rgba(0, 0, 0, 0) 22%,
      rgba(0, 0, 0, 0.65) 100%
    );
    --center-color:white;
    --center-shadow:var(--hand-color);
  }
  :host .no-lighting div.dial{
    box-shadow: none;
  }
  :host div.dial .lbl {
    transform: scale(-1, 1);
    width: 100%;
    margin: 2px auto;
    position: absolute;
    bottom: -27%;
    padding: 10%;
    left:2.5px;
    text-align: center;
    white-space: nowrap;
    z-index: 3;
    color:var(--label-color);
  }
  :host div.dial .lbl.plain{
    bottom:0;
  }
  :host .lbl span {
    border-radius: 36%;
    padding: 2px 10px;
    min-width: var(--label-min-width);
    display: inline-block;
    background-color:var(--label-bg);
    text-shadow: 0 1px 1px #fff;
  }
  :host div.dial:before {
    content: '';
    background-color: var(--center-color);
    background-image: var(--center-gradient);
    border-radius: 50%;
    box-shadow:0 0 0 1px var(--center-shadow);
    //border-color: var(--center-color);
    height: 8%;
    width: 8%;
    position: absolute;
    display: inline-block;
    top: 50%;
    left: 50%;
    margin:-4%;
    z-index: 14;
   }
  :host .color-band {
    position: absolute;
    border-radius: 50%;
    height: 100%;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 2;
    transform: scale(-1, 1);

  }
  :host .color-band:before {
    content: " ";
    position: absolute;
    top: 7%;
    left: 10%;
    height: 43%;
    width: 80%;
    border-radius: 50% 50% 50% 50%/75% 75% 25% 25%;
    box-shadow: inset 0 -.6em 1.35em rgba(255, 255, 255, .3),inset 0 -.1em .2em rgba(255, 255, 255, .3), inset 0 .5em 2.2em rgba(255, 255, 255, .5);
    background-color:rgba(255,255,255,.1);
    z-index: 11;
    opacity:.6;

  }
  :host .no-lighting .color-band:before{
    display: none;

  }
  :host .no-lighting .color-band:after{
    background-image: none;
    box-shadow: none;
  }
  :host .color-band:after {
    content: '';
    position: absolute;
    border-radius: 50%;
    height: 88%;
    width: 88%;
    top: 6%;
    left: 6%;
    background: var(--dial-background);
    background-image:var(--dial-gradient);
  }
`, m = (a) => k(255, Math.round(Number(a))), f = (a) => m(a * 255), p = (a) => k(1, a / 255), k = (a, t) => Math.max(0, Math.min(a, t)), W = (a) => a <= 0.04045 ? a / 12.92 : Math.pow((a + 0.055) / 1.055, 2.4), K = (a) => a <= 31308e-7 ? 12.92 * a : 1.055 * Math.pow(a, 1 / 2.4) - 0.055, Y = (a) => {
  a = (a % 360 + 360) % 360;
  const t = 1 - Math.abs(a / 60 % 2 - 1);
  return a < 60 ? [1, t, 0] : a < 120 ? [t, 1, 0] : a < 180 ? [0, 1, t] : a < 240 ? [0, t, 1] : a < 300 ? [t, 0, 1] : [1, 0, t];
}, L = (a, t, e) => {
  let r = t - a;
  return r > 180 ? r -= 360 : r < -180 && (r += 360), (a + r * e + 360) % 360;
}, A = (a) => Math.round(a * 1e3) / 1e3, N = (a, t) => [
  a[0][0] * t[0] + a[0][1] * t[1] + a[0][2] * t[2],
  a[1][0] * t[0] + a[1][1] * t[1] + a[1][2] * t[2],
  a[2][0] * t[0] + a[2][1] * t[1] + a[2][2] * t[2]
], y = (a) => a === void 0 ? 1 : (typeof a == "string" && a.indexOf("%") > 0 && (a = Number(a.split("%")[0]) / 100), a = Number(Number(a).toFixed(3)), isNaN(a) ? 1 : k(1, a)), I = {
  aliceblue: "#F0F8FF",
  antiquewhite: "#FAEBD7",
  aqua: "#00FFFF",
  aquamarine: "#7FFFD4",
  azure: "#F0FFFF",
  beige: "#F5F5DC",
  bisque: "#FFE4C4",
  black: "#000000",
  blanchedalmond: "#FFEBCD",
  blue: "#0000FF",
  blueviolet: "#8A2BE2",
  brown: "#A52A2A",
  burlywood: "#DEB887",
  cadetblue: "#5F9EA0",
  chartreuse: "#7FFF00",
  chocolate: "#D2691E",
  coral: "#FF7F50",
  cornflowerblue: "#6495ED",
  cornsilk: "#FFF8DC",
  crimson: "#DC143C",
  cyan: "#00FFFF",
  darkblue: "#00008B",
  darkcyan: "#008B8B",
  darkgoldenrod: "#B8860B",
  darkgray: "#A9A9A9",
  darkgrey: "#A9A9A9",
  darkgreen: "#006400",
  darkkhaki: "#BDB76B",
  darkmagenta: "#8B008B",
  darkolivegreen: "#556B2F",
  darkorange: "#FF8C00",
  darkorchid: "#9932CC",
  darkred: "#8B0000",
  darksalmon: "#E9967A",
  darkseagreen: "#8FBC8F",
  darkslateblue: "#483D8B",
  darkslategray: "#2F4F4F",
  darkslategrey: "#2F4F4F",
  darkturquoise: "#00CED1",
  darkviolet: "#9400D3",
  deeppink: "#FF1493",
  deepskyblue: "#00BFFF",
  dimgray: "#696969",
  dimgrey: "#696969",
  dodgerblue: "#1E90FF",
  firebrick: "#B22222",
  floralwhite: "#FFFAF0",
  forestgreen: "#228B22",
  fuchsia: "#FF00FF",
  gainsboro: "#DCDCDC",
  ghostwhite: "#F8F8FF",
  gold: "#FFD700",
  goldenrod: "#DAA520",
  gray: "#808080",
  grey: "#808080",
  green: "#008000",
  greenyellow: "#ADFF2F",
  honeydew: "#F0FFF0",
  hotpink: "#FF69B4",
  indianred: "#CD5C5C",
  indigo: "#4B0082",
  ivory: "#FFFFF0",
  khaki: "#F0E68C",
  lavender: "#E6E6FA",
  lavenderblush: "#FFF0F5",
  lawngreen: "#7CFC00",
  lemonchiffon: "#FFFACD",
  lightblue: "#ADD8E6",
  lightcoral: "#F08080",
  lightcyan: "#E0FFFF",
  lightgoldenrodyellow: "#FAFAD2",
  lightgray: "#D3D3D3",
  lightgrey: "#D3D3D3",
  lightgreen: "#90EE90",
  lightpink: "#FFB6C1",
  lightsalmon: "#FFA07A",
  lightseagreen: "#20B2AA",
  lightskyblue: "#87CEFA",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  lightsteelblue: "#B0C4DE",
  lightyellow: "#FFFFE0",
  lime: "#00FF00",
  limegreen: "#32CD32",
  linen: "#FAF0E6",
  magenta: "#FF00FF",
  maroon: "#800000",
  mediumaquamarine: "#66CDAA",
  mediumblue: "#0000CD",
  mediumorchid: "#BA55D3",
  mediumpurple: "#9370DB",
  mediumseagreen: "#3CB371",
  mediumslateblue: "#7B68EE",
  mediumspringgreen: "#00FA9A",
  mediumturquoise: "#48D1CC",
  mediumvioletred: "#C71585",
  midnightblue: "#191970",
  mintcream: "#F5FFFA",
  mistyrose: "#FFE4E1",
  moccasin: "#FFE4B5",
  navajowhite: "#FFDEAD",
  navy: "#000080",
  oldlace: "#FDF5E6",
  olive: "#808000",
  olivedrab: "#6B8E23",
  orange: "#FFA500",
  orangered: "#FF4500",
  orchid: "#DA70D6",
  palegoldenrod: "#EEE8AA",
  palegreen: "#98FB98",
  paleturquoise: "#AFEEEE",
  palevioletred: "#DB7093",
  papayawhip: "#FFEFD5",
  peachpuff: "#FFDAB9",
  peru: "#CD853F",
  pink: "#FFC0CB",
  plum: "#DDA0DD",
  powderblue: "#B0E0E6",
  purple: "#800080",
  rebeccapurple: "#663399",
  red: "#FF0000",
  rosybrown: "#BC8F8F",
  royalblue: "#4169E1",
  saddlebrown: "#8B4513",
  salmon: "#FA8072",
  sandybrown: "#F4A460",
  seagreen: "#2E8B57",
  seashell: "#FFF5EE",
  sienna: "#A0522D",
  silver: "#C0C0C0",
  skyblue: "#87CEEB",
  slateblue: "#6A5ACD",
  slategray: "#708090",
  slategrey: "#708090",
  snow: "#FFFAFA",
  springgreen: "#00FF7F",
  steelblue: "#4682B4",
  tan: "#D2B48C",
  teal: "#008080",
  thistle: "#D8BFD8",
  tomato: "#FF6347",
  turquoise: "#40E0D0",
  violet: "#EE82EE",
  wheat: "#F5DEB3",
  white: "#FFFFFF",
  whitesmoke: "#F5F5F5",
  yellow: "#FFFF00",
  yellowgreen: "#9ACD32"
};
class h {
  constructor(t, e, r, s) {
    return h.isBaseConstructor(t) ? (this.r = m(t.r), this.g = m(t.g), this.b = m(t.b), t.a !== void 0 && (this.a = y(t.a)), this) : h.parse(t, e, r, s);
  }
  static parse(t, e, r, s) {
    if (h.isBaseConstructor(t))
      return new h(t);
    if (e !== void 0 && r !== void 0) {
      let i = m(t);
      return e = m(e), r = m(r), s !== void 0 && (s = y(s)), new h({ r: i, g: e, b: r, a: s });
    }
    if (Array.isArray(t))
      return h.fromArray(t);
    if (typeof t == "string") {
      let i;
      if (e !== void 0 && Number(e) <= 1 && Number(e) >= 0 && (i = Number(e)), t.startsWith("#"))
        return h.fromHex(t, i);
      if (I[t.toLowerCase()])
        return h.fromNamed(t, i);
      if (t.startsWith("rgb"))
        return h.fromRgbString(t);
      if (t === "transparent") {
        let n, l, o, c;
        return n = l = o = c = 0, new h({ r: n, g: l, b: o, a: c });
      } else
        return null;
    } else if (typeof t == "object")
      return t.a !== void 0 && (this.a = y(t.a)), t.h !== void 0 ? t.l !== void 0 && t.c !== void 0 ? h.fromOklch(t) : t.v !== void 0 ? h.fromHsv(t) : t.l !== void 0 ? h.fromHsl(t) : t.w !== void 0 ? h.fromHwb(t) : null : t.c !== void 0 ? h.fromCMYK(t) : this;
    return h.fromArray([0, 0, 0]);
  }
  static isBaseConstructor(t) {
    return typeof t == "object" && t.r !== void 0 && t.g !== void 0 && t.b !== void 0;
  }
  static fromNamed(t, e) {
    return h.fromHex(I[t.toLowerCase()], e);
  }
  static fromArray(t) {
    t = t.filter((r) => r !== "" && isFinite(r));
    const e = {
      r: m(t[0]),
      g: m(t[1]),
      b: m(t[2])
    };
    return t[3] !== void 0 && (e.a = y(t[3])), new h(e);
  }
  static fromHex(t, e) {
    t = t.replace("#", ""), (t.length === 3 || t.length === 4) && (t = t.split("").map((s) => s + s).join(""));
    let r = t.match(/[A-Za-z0-9]{2}/g).map((s) => parseInt(s, 16));
    return r.length === 4 ? r[3] /= 255 : e !== void 0 && (r[3] = e), h.fromArray(r);
  }
  static fromRgbString(t) {
    if (t.includes(","))
      return h.fromArray(t.split("(")[1].split(")")[0].split(","));
    const e = t.replace("/", " ").split("(")[1].replace(")", "").split(" ").filter((r) => r !== "" && isFinite(Number(r)));
    return h.fromArray(e);
  }
  static fromHsv({ h: t, s: e, v: r }) {
    e = e / 100, r = r / 100;
    const s = Math.floor(t / 60 % 6), i = t / 60 - s, n = r * (1 - e), l = r * (1 - i * e), o = r * (1 - (1 - i) * e), u = [
      [r, o, n],
      [l, r, n],
      [n, r, o],
      [n, l, r],
      [o, n, r],
      [r, n, l]
    ][s].map((d) => Math.round(d * 256));
    return new h({ r: m(u[0]), g: m(u[1]), b: m(u[2]) });
  }
  static fromHsl({ h: t, s: e, l: r }) {
    e /= 100, r /= 100;
    const s = (1 - Math.abs(2 * r - 1)) * e, i = s * (1 - Math.abs(t / 60 % 2 - 1)), n = r - s / 2;
    let l = 0, o = 0, c = 0;
    return 0 <= t && t < 60 ? (l = s, o = i, c = 0) : 60 <= t && t < 120 ? (l = i, o = s, c = 0) : 120 <= t && t < 180 ? (l = 0, o = s, c = i) : 180 <= t && t < 240 ? (l = 0, o = i, c = s) : 240 <= t && t < 300 ? (l = i, o = 0, c = s) : 300 <= t && t < 360 && (l = s, o = 0, c = i), new h({
      r: f(n + l),
      g: f(n + o),
      b: f(n + c)
    });
  }
  static fromCMYK({ c: t, m: e, y: r, k: s, a: i }) {
    s = Number(s) / 100;
    const n = (l) => f(
      1 - Math.min(1, Number(l) / 100 * (1 - s) + s)
    );
    return new h({ r: n(t), g: n(e), b: n(r), a: i });
  }
  static fromHwb({ h: t, w: e, b: r, a: s }) {
    e = Number(e) / 100, r = Number(r) / 100;
    let i;
    if (e + r >= 1) {
      const n = e / (e + r);
      i = [n, n, n];
    } else {
      const n = Y(Number(t)), l = 1 - e - r;
      i = n.map((o) => o * l + e);
    }
    return new h({
      r: f(i[0]),
      g: f(i[1]),
      b: f(i[2]),
      a: s
    });
  }
  static fromOklch({ l: t, c: e, h: r, a: s }) {
    t = k(1, Number(t)), e = Math.max(0, Number(e)), r = Number(r) % 360;
    const i = r * Math.PI / 180, n = e * Math.cos(i), l = e * Math.sin(i), o = t + 0.3963377774 * n + 0.2158037573 * l, c = t - 0.1055613458 * n - 0.0638541728 * l, u = t - 0.0894841775 * n - 1.291485548 * l, d = [o ** 3, c ** 3, u ** 3], g = N([
      [4.0767416621, -3.3077115913, 0.2309699292],
      [-1.2684380046, 2.6097574011, -0.3413193965],
      [-0.0041960863, -0.7034186147, 1.707614701]
    ], d).map((w) => m(255 * K(Math.max(0, w))));
    return new h({ r: g[0], g: g[1], b: g[2], a: y(s) });
  }
  /** Getters **/
  get alpha() {
    return this.a === void 0 ? 1 : this.a;
  }
  get rgb() {
    return [this.r, this.g, this.b];
  }
  get rgba() {
    return [this.r, this.g, this.b, this.alpha];
  }
  get rgbObj() {
    let { r: t, g: e, b: r } = this;
    return { r: t, g: e, b: r, a: this.alpha };
  }
  get css() {
    return this.rgbString;
  }
  get rgbString() {
    return this.a === void 0 ? `rgb(${this.rgb.join(",")})` : `rgba(${this.rgba.join(",")})`;
  }
  get rgbaString() {
    return `rgba(${this.rgba.join(",")})`;
  }
  get hex() {
    return `#${this.rgb.map((t) => t.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  }
  get hexa() {
    return this.rgbaHex;
  }
  get rgbaHex() {
    let t = this.rgba;
    return t[3] = f(t[3]), `#${t.map((e) => e.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  }
  get hsv() {
    const t = p(this.r), e = p(this.g), r = p(this.b), s = Math.min(t, e, r), i = Math.max(t, e, r);
    let n;
    const l = i, o = i - s;
    o === 0 ? n = 0 : i === t ? n = 60 * ((e - r) / o) % 360 : i === e ? n = 60 * ((r - t) / o) + 120 : i === r ? n = 60 * ((t - e) / o) + 240 : n = 0, n < 0 && (n += 360);
    const c = i === 0 ? 0 : 1 - s / i;
    return {
      h: Math.round(n),
      s: Math.round(c * 100),
      v: Math.round(l * 100),
      a: this.alpha
    };
  }
  get hsla() {
    return this.hsl;
  }
  get hsva() {
    return this.hsv;
  }
  get hsl() {
    const t = p(this.r), e = p(this.g), r = p(this.b), s = Math.max(t, e, r), i = Math.min(t, e, r);
    let n, l;
    const o = (s + i) / 2;
    if (s === i)
      n = l = 0;
    else {
      const c = s - i;
      switch (l = o > 0.5 ? c / (2 - s - i) : c / (s + i), s) {
        case t:
          n = (e - r) / c + (e < r ? 6 : 0);
          break;
        case e:
          n = (r - t) / c + 2;
          break;
        case r:
          n = (t - e) / c + 4;
          break;
      }
      n /= 6;
    }
    return {
      h: Math.round(n * 360),
      s: Math.round(l * 100),
      l: Math.round(o * 100),
      a: this.alpha
    };
  }
  get cmyk() {
    let t, e, r, s;
    const i = parseFloat(this.r) / 255, n = parseFloat(this.g) / 255, l = parseFloat(this.b) / 255;
    s = 1 - Math.max(i, n, l), s === 1 ? t = e = r = 0 : (t = (1 - i - s) / (1 - s), e = (1 - n - s) / (1 - s), r = (1 - l - s) / (1 - s)), t = Math.round(100 * t), e = Math.round(100 * e), r = Math.round(100 * r), s = Math.round(100 * s);
    const o = { c: t, m: e, y: r, k: s };
    return this.a !== void 0 && (o.a = this.alpha), o;
  }
  get cmyka() {
    return this.cmyk;
  }
  get hwba() {
    return this.hwb;
  }
  get hwb() {
    const t = p(this.r), e = p(this.g), r = p(this.b), s = Math.max(t, e, r), i = Math.min(t, e, r), n = Math.round(i * 100), l = Math.round((1 - s) * 100);
    return { h: this.hsl.h, w: n, b: l, a: this.alpha };
  }
  get oklch() {
    const { r: t, g: e, b: r, a: s } = this, n = [t / 255, e / 255, r / 255].map(W), o = N([
      [0.4122214708, 0.5363325363, 0.0514459929],
      [0.2119034982, 0.6806995451, 0.1073969566],
      [0.0883024619, 0.2817188376, 0.6299787005]
    ], n).map(Math.cbrt), [c, u, d] = N([
      [0.2104542553, 0.793617785, -0.0040720468],
      [1.9779984951, -2.428592205, 0.4505937099],
      [0.0259040371, 0.7827717662, -0.808675766]
    ], o), b = Math.sqrt(u ** 2 + d ** 2);
    let g = Math.atan2(d, u) * 180 / Math.PI;
    return g < 0 && (g += 360), { l: c, c: b, h: g, a: s };
  }
  get oklchString() {
    const { l: t, c: e, h: r } = this.oklch;
    return `oklch(${A(t)} ${A(e)} ${A(r)})`;
  }
  get oklchaString() {
    const { l: t, c: e, h: r, a: s } = this.oklch;
    return `oklch(${A(t)} ${A(e)} ${A(r)} / ${s})`;
  }
  get hslString() {
    const t = this.hsl;
    return `hsl(${t.h}, ${t.s}%, ${t.l}%)`;
  }
  get hslaString() {
    const t = this.hsl;
    return `hsla(${t.h}, ${t.s}%, ${t.l}%, ${t.a})`;
  }
  get hsvString() {
    const { h: t, s: e, v: r } = this.hsv;
    return `hsv(${t}, ${e}%, ${r}%)`;
  }
  get cmykString() {
    const t = this.cmyk;
    return `cmyk(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%)`;
  }
  get cmykaString() {
    const t = this.cmyk;
    return `cmyka(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%, ${t.a})`;
  }
  get hwbString() {
    const { h: t, w: e, b: r } = this.hwb;
    return `hwb(${t} ${e}% ${r}%)`;
  }
  get hwbaString() {
    const { h: t, w: e, b: r, a: s } = this.hwb;
    return `hwb(${t} ${e}% ${r}% / ${s})`;
  }
  get isGrayScale() {
    return this.r === this.g && this.g === this.b;
  }
  /** Functions **/
  toString(t = "rgb", e = {}) {
    const r = !!e.modern;
    if (t === "hwb" || t === "hwba") {
      const { h: s, w: i, b: n } = this.hwb, l = this.alpha, o = this.a !== void 0;
      return r ? o || t === "hwba" ? `hwb(${s} ${i}% ${n}% / ${l})` : `hwb(${s} ${i}% ${n}%)` : o || t === "hwba" ? `hwb(${s}, ${i}%, ${n}%, ${l})` : `hwb(${s}, ${i}%, ${n}%)`;
    }
    if (r && (t === "rgb" || t === void 0))
      return this.a === void 0 ? `rgb(${this.r} ${this.g} ${this.b})` : `rgb(${this.r} ${this.g} ${this.b} / ${this.alpha})`;
    if (r && (t === "hsl" || t === "hsla")) {
      const s = this.hsl;
      return this.a === void 0 && t === "hsl" ? `hsl(${s.h} ${s.s}% ${s.l}%)` : `hsl(${s.h} ${s.s}% ${s.l}% / ${s.a})`;
    }
    switch (t) {
      case "rgb":
        return this.rgbString;
      case "hex":
        return this.hex;
      case "rgbaHex":
        return this.hexa;
      case "hsl":
        return this.hslString;
      case "hsla":
        return this.hslaString;
      case "hsv":
        return this.hsvString;
      case "cmyk":
        return this.cmykString;
      case "cmyka":
        return this.cmykaString;
      case "oklch":
        return this.oklchString;
      case "oklcha":
        return this.oklchaString;
      default:
        return this.rgbString;
    }
  }
  mix(t, e = 0.5, r = "rgb") {
    if (r === "oklch") {
      const l = this.oklch, o = h.parse(t).oklch, c = y(e);
      return h.fromOklch({
        l: l.l + (o.l - l.l) * c,
        c: l.c + (o.c - l.c) * c,
        h: L(l.h, o.h, c),
        a: this.alpha + (h.parse(t).alpha - this.alpha) * c
      });
    }
    if (r === "hsl") {
      const l = this.hsl, o = h.parse(t).hsl, c = y(e);
      return h.fromHsl({
        h: L(l.h, o.h, c),
        s: l.s + (o.s - l.s) * c,
        l: l.l + (o.l - l.l) * c,
        a: this.alpha + (h.parse(t).alpha - this.alpha) * c
      });
    }
    const s = this.rgba;
    s[3] = f(s[3]);
    const i = h.parse(t).rgba;
    i[3] = f(i[3]), e = y(e);
    const n = s.map((l, o) => {
      const c = i[o], u = c < l, d = u ? l - c : c - l, b = Math.round(d * e);
      return u ? l - b : b + l;
    });
    return n[3] = p(n[3]), h.fromArray(n);
  }
  adjustSatLum(t, e, r) {
    const s = this.hsl;
    let i = s[t], n = (r ? i : 100 - i) * e;
    return s[t] = k(100, r ? i - n : i + n), s.a = this.a, h.parse(s);
  }
  lighten(t, e = "hsl") {
    if (e === "oklch") {
      const r = this.oklch;
      return h.fromOklch({
        l: k(1, r.l + (1 - r.l) * t),
        c: r.c,
        h: r.h,
        a: this.alpha
      });
    }
    return this.adjustSatLum("l", t, !1);
  }
  darken(t, e = "hsl") {
    if (e === "oklch") {
      const r = this.oklch;
      return h.fromOklch({
        l: k(1, r.l - r.l * t),
        c: r.c,
        h: r.h,
        a: this.alpha
      });
    }
    return this.adjustSatLum("l", t, !0);
  }
  saturate(t, e = !1, r = "hsl") {
    if (r === "oklch") {
      const s = this.oklch, i = e ? s.c * (1 - Math.abs(t)) : s.c * (1 + t);
      return h.fromOklch({ l: s.l, c: Math.max(0, i), h: s.h, a: this.alpha });
    }
    return t === 0 ? this : (t < 0 && (e = !0, t = -t), this.adjustSatLum("s", t, e));
  }
  desaturate(t, e = "hsl") {
    if (e === "oklch") {
      const i = this.oklch;
      return h.fromOklch({
        l: i.l,
        c: Math.max(0, i.c * (1 - t)),
        h: i.h,
        a: this.alpha
      });
    }
    const { h: r, l: s } = this.hsl;
    return t >= 1 ? h.fromHsl({ h: r, l: s, s: 0 }) : h.fromHsl({ h: r, l: s, s: k(100, s * (1 - t)) });
  }
  grayscale() {
    return this.desaturate(1);
  }
  rotate(t) {
    return this.hue(t);
  }
  hue(t) {
    const e = this.hsl;
    return e.h = Math.round(e.h + t) % 360, e.a = this.a, h.parse(e);
  }
  fadeIn(t, e) {
    let r = this.alpha;
    const { r: s, g: i, b: n } = this;
    let l = (1 - r) * t;
    return r = e ? r - l : r + l, h.parse({ r: s, g: i, b: n, a: r });
  }
  fadeOut(t) {
    return this.fadeIn(t, !0);
  }
  negate() {
    let t = this.rgb.map((e) => 255 - e);
    return this.a !== void 0 && t.push(this.alpha), h.fromArray(t);
  }
  toAlpha(t) {
    return h.parse({ ...this.rgbObj, a: t });
  }
  toHSVSaturation(t) {
    return h.parse({ ...this.hsv, s: t });
  }
  toHSLSaturation(t) {
    return h.parse({ ...this.hsl, s: t });
  }
  toLuminance(t) {
    return h.parse({ ...this.hsl, l: t });
  }
  toHue(t) {
    return h.fromHsl({ ...this.hsl, h: t % 360 });
  }
  toValue(t) {
    return h.parse({ ...this.hsv, v: t });
  }
  toOklchLightness(t) {
    const e = this.oklch;
    return e.l = k(1, Number(t)), h.fromOklch(e);
  }
  toChroma(t) {
    const e = this.oklch;
    return e.c = Math.max(0, Number(t)), h.fromOklch(e);
  }
  getShades(t = 10, e = "hsl", r = 0.95, s = 0.05) {
    if (t < 2)
      return [this];
    const i = [], n = (r - s) / (t - 1);
    if (e === "hsl") {
      const { h: l, s: o } = this.hsl;
      for (let c = 0; c < t; c++) {
        const u = r * 100 - c * n * 100;
        i.push(h.fromHsl({ h: l, s: o, l: u }));
      }
    } else {
      const { h: l, c: o, a: c } = this.oklch;
      for (let u = 0; u < t; u++) {
        const d = r - u * n;
        i.push(h.fromOklch({ l: d, c: o, h: l, a: c }));
      }
    }
    return i;
  }
  /** WCAG 2.1 accessibility helpers **/
  get relativeLuminance() {
    const t = (e) => {
      const r = e / 255;
      return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * t(this.r) + 0.7152 * t(this.g) + 0.0722 * t(this.b);
  }
  contrast(t) {
    const e = this.relativeLuminance, r = h.parse(t).relativeLuminance, [s, i] = e >= r ? [e, r] : [r, e];
    return (s + 0.05) / (i + 0.05);
  }
  isReadable(t, { level: e = "AA", size: r = "normal" } = {}) {
    const s = this.contrast(t);
    return e === "AAA" ? r === "large" ? s >= 4.5 : s >= 7 : r === "large" ? s >= 3 : s >= 4.5;
  }
  /** Value equality **/
  equals(t) {
    const e = h.parse(t);
    return this.r === e.r && this.g === e.g && this.b === e.b && this.alpha === e.alpha;
  }
  /** Color harmonies (return arrays of Color instances) **/
  complementary() {
    return [this, this.hue(180)];
  }
  analogous(t = 30) {
    return [this.hue(-t), this, this.hue(t)];
  }
  triadic() {
    return [this, this.hue(120), this.hue(240)];
  }
  tetradic(t = 60) {
    return [this, this.hue(t), this.hue(180), this.hue(180 + t)];
  }
  /** Nearest HTML named color (brute-force against namedColors) **/
  static nearestNamed(t) {
    const e = t instanceof h ? t : h.parse(t);
    let r = null, s = 1 / 0;
    for (const [i, n] of Object.entries(I)) {
      const l = h.fromHex(n), o = (l.r - e.r) ** 2 + (l.g - e.g) ** 2 + (l.b - e.b) ** 2;
      o < s && (s = o, r = i);
    }
    return r;
  }
  nearestNamed() {
    return h.nearestNamed(this);
  }
}
const C = (a) => {
  try {
    return a != null && a.constructor && a.constructor.name.toLowerCase();
  } catch {
    return console.warn({ noonemadeyou: a }), "undefinable";
  }
}, F = (a, t) => (
  // brace yourself for the punchline
  t === null ? a === "null" || a === "nullOrUndef" : t === void 0 ? a === "undefined" || a === "nullOrUndef" : typeof t === a && C(t) === a
), z = ["boolean", "number", "string", "array", "object", "date", "function", "null", "undefined", "nullOrUndef"], H = {
  boolean: (a) => F("boolean", a),
  bool: (a) => F("boolean", a),
  number: (a) => F("number", a),
  string: (a) => F("string", a),
  array: (a) => Array.isArray(a),
  object: (a) => F("object", a),
  date: (a) => C(a) === "date" && typeof a == "object",
  function: (a) => F("function", a),
  null: (a) => F("null", a),
  undefined: (a) => F("undefined", a),
  nullOrUndef: (a) => F("nullOrUndef", a),
  primitive: (a) => z.slice(0, 3).includes(typeof a),
  custom: (a) => !X(a),
  snum: (a) => a != null && a !== "" && !isNaN(Number(a))
}, X = (a) => z.find((t) => H[t](a));
class O {
  constructor(t = null, e = null) {
    this.min = t, this.max = e;
  }
  static create(t, e = null, r = null, s) {
    e = e ?? Math.min(...t), r = r ?? Math.max(...t);
    let i = new O(e, r);
    return i.val = s, i;
  }
  get spread() {
    return this.max - this.min;
  }
  get valAtPct() {
    return (t) => this.min + this.spread * t;
  }
  get pctAtVal() {
    return (t) => (t - this.min) / this.spread;
  }
  get pct() {
    return (this._val - this.min) / this.spread;
  }
  get cssPct() {
    return `${(this.pct * 100).toFixed(1)}%`;
  }
  get val() {
    return this._val;
  }
  set val(t) {
    this._val = t;
  }
}
const Z = (a, t) => {
  let e = !1;
  return a.split(",").length < 2 ? (t("scale", "invalid scaleValues attribute string"), null) : a.split(",").map((r, s) => (r = r.trim(), s || (e = r.endsWith("%")), r.endsWith("%") ? (s && !e && t("scale", "Error: mixture of percent and number values found in scaleValues"), r = Number(r.replace("%", "")) / 100, (r < 0 || r > 100) && t("scale", "Percentage scale values must begin with 0% and end with 100%")) : (s && e && t("scale", "Error: mixture of percent and number values found in scaleValues"), r = Number(r)), isNaN(r) && t("scale", "Error parsing scale values. Enter comma-separated scale from low to high. Append with % for a percent scale"), r));
};
class j {
  constructor(t, { fluid: e, reversed: r, dataItem: s } = {}) {
    this.fluid = e, this.reversed = r, this.dataItem = s, this.initInputs(t);
  }
  static fromScaleAttributes(t, e) {
    let { values: r, colors: s, min: i, max: n, fluid: l } = t, o = !0, c = (d, b) => {
      o = !1, e(d, b);
    };
    if (r = Array.isArray(r) ? r : Z(r, c), !o)
      return null;
    const u = O.create(r, i, n);
    if (s = Array.isArray(s) ? s.map((d) => h.parse(d)) : s.split(",").map((d) => h.parse(d.trim())), s.length === r.length - 1) {
      let d = s.map((b, g) => ({
        color: b,
        pos: u.pctAtVal(r[g])
      }));
      return new j(d, { fluid: l, dataItem: u });
    } else
      c("scale", "colors.length should be scaleValues.length - 1.");
  }
  initInputs(t) {
    let e = Array.isArray(t[0]) ? [...t].map((r) => ({ pos: Number(r[0]), color: h.parse(r[1]), lbl: r[2] })) : [...t];
    try {
      e = J(e, "pos"), this.reversed && (e = e.reverse()), this.inputs = e.map((r, s) => (r.index = s, r));
    } catch (r) {
      console.warn({ inputsSort: r, inputs: e });
    }
  }
  addThreshold(t, e) {
    e || (e = this.getColor(t)), this.initInputs([...this.inputs, { pos: t, color: e, lbl: "" }]);
  }
  removeThreshold(t) {
    let e = [...this.inputs];
    e.splice(e.findIndex((r) => r.pos === t), 1), this.initInputs(e);
  }
  get spread() {
    return this.dataItem.spread;
  }
  get posFromVal() {
    return (t) => {
      if (H.nullOrUndef(t))
        return this.dataItem.pct;
      let { min: e, max: r } = this.dataItem, s = (t - e) / (r - e);
      return Math.max(0, Math.min(s, 1));
    };
  }
  getColor(t, e) {
    var b;
    if (e && (t = this.posFromVal(t)), isNaN(t))
      return "#ccc";
    let r = this.stops.findIndex((g) => g.pos >= t);
    if (t <= 0 || !r)
      return this.colors[0];
    if (r === -1)
      return this.colors[this.colors.length - 1];
    let s = Math.max(0, r - 1);
    if (!this.fluid)
      return (b = this.stops[s]) == null ? void 0 : b.color;
    let { stops: i, positions: n } = this, l = i[r].color, o = i[s].color, c = i[r].pos, u = i[s].pos, d = (t - c) / (u - c);
    return isNaN(d) && console.warn({ p1: c, p2: u, pos: t, positions: n, i1: r, i2: s }), h.parse(l).mix(o, d);
  }
  get valFromPos() {
    return (t) => {
      var e;
      return (e = this.dataItem) != null && e.valAtPct ? this.dataItem.valAtPct(t) : t * 100;
    };
  }
  get ranges() {
    let t = [...this.positions], e = [...this.inputs];
    return t.map((s, i) => {
      let n = s, l = t[i + 1] ?? 1, o = e[i].color;
      return {
        posFrom: 1 - l,
        posTo: 1 - n,
        color: o,
        lbl: e[i].lbl,
        from: l,
        to: n,
        limit: t[i - 1] ?? 0,
        size: l - n
      };
    });
  }
  get ticks() {
    return [...this.positions.map((t) => this.valFromPos(t)), this.dataItem.max];
  }
  get positions() {
    return this.inputs.map((t) => t.pos);
  }
  get colors() {
    return this.inputs.map((t) => t.color);
  }
  get stops() {
    let { inputs: t, fluid: e } = this;
    if (t = [...t, { pos: 1, color: t[t.length - 1].color }], e) {
      t.length - 1;
      const r = (s) => {
        var o;
        let i = t[s].pos;
        if (i === 1)
          return i;
        let l = (((o = t[s + 1]) == null ? void 0 : o.pos) ?? 1) - i;
        return i + l / 2;
      };
      return this.inputs.map((s, i) => ({
        color: s.color,
        pos: r(i)
      }));
    }
    return this.inputs.flatMap(({ color: r, pos: s }, i) => {
      var n;
      return [
        { color: r, pos: s },
        { color: r, pos: ((n = this.inputs[i + 1]) == null ? void 0 : n.pos) ?? 1 }
      ];
    });
  }
  get scaledStops() {
    return (t, e, r = 1, s = 0) => {
      let i = this.dataItem.min - t, n = e - this.dataItem.max, l = this.spread + n + i, o = this.stops.map((g) => this.valFromPos(g.pos));
      o[0] = t, this.fluid && o.push(this.dataItem.max);
      let c = o.map((g) => g - t), u = [...this.stops];
      if (this.fluid) {
        let g = { color: u[u.length - 1].color, pos: 1 };
        u.push(g);
      }
      let d = c.map((g) => s + g / l * r);
      return u.map((g, w) => `${g.color} ${(d[w] * 100).toFixed(1)}%`);
    };
  }
  get stopCss() {
    return this.stops.map(({ color: t, pos: e }) => `${t} ${(e * 100).toFixed(1)}%`).join(", ");
  }
}
const J = (a, t) => a.sort((e, r) => {
  let s = t === void 0 ? e : e[t], i = t === void 0 ? r : r[t];
  if (!isNaN(s) && !isNaN(i))
    return s - i;
  if (typeof s == "string" && typeof i == "string")
    return s < i ? -1 : s > i ? 1 : 0;
}), S = (a) => `${a}px`;
class E extends R {
  constructor() {
    super(), this.size = 300, this.scaleValues = "0,10,20,70,80,90,100", this.scaleColors = "#666, #888, green, yellow, orange, red", this.value = 0, this.valuePrecision = 0, this.ticks = "10", this.minorTicks = 5, this.errors = [], this.hasErrors = !1;
  }
  errorHandler(t, e) {
    console.error({ [t + "Error"]: e }), this.errors.push({ [t + "Error"]: e }), this.hasErrors = !0;
  }
  initThresholds() {
    let { scaleValues: t, scaleColors: e, fluidColors: r } = this;
    const s = {
      values: t,
      colors: e,
      fluid: r
    }, i = (n, l) => this.errorHandler(n, l);
    this.thresholds = j.fromScaleAttributes(s, i), this.errors.length || (this.ticks = this.tickAttr);
  }
  willUpdate(t) {
    if (t.has("options") && this.options) {
      for (const [e, r] of Object.entries(this.options))
        e !== "options" && (this[e] = r);
      this.errors = [], this.hasErrors = !1, this.initThresholds();
    } else
      this.thresholds && (t.has("fluidColors") && (this.thresholds.fluid = this.fluidColors), ["scaleColors", "scaleValues", "minorTicks"].some((r) => t.has(r)) && this.initThresholds());
    if (this.thresholds && this.shadowRoot) {
      const e = h.parse(
        getComputedStyle(this.shadowRoot.host).getPropertyValue("--hand-color").trim() || "#ddd"
      ), r = this.shadowRoot.querySelector("div.dial");
      if (r && !this.dialButtonInit && (e != null && e.hsl)) {
        if (e.hsl.l < 40) {
          r.style.setProperty("--center-color", e.darken(0.2));
          let { r: s, g: i, b: n } = e.lighten(0.35), l = `radial-gradient(ellipse at center,
      rgba(${s}, ${i}, ${n}, 1) 0%,
      rgba(${s}, ${i}, ${n}, .8) 22%,
      rgba(0,0,0, .5) 22%,
      rgba(${s}, ${i}, ${n}, .4) 27%,
      rgba(0,0,0, .2) 100%
    )${this.plain ? "" : ",conic-gradient(from 180deg at 50.0% 50.0%,rgba(0,0,0,0) 98.00deg,rgba(255,255,255,0.3) 103.00deg, rgba(255,255,255,0.5) 180.00deg,      rgba(255,255,255,0.3) 257.00deg,      rgba(0,0,0,0) 265.00deg    )"}`;
          r.style.setProperty("--center-gradient", l);
        } else
          r.style.setProperty("--center-color", e.lighten(0.2));
        r.style.setProperty("--center-shadow", e.lighten(0.2)), this.dialButtonInit = !0;
      }
    }
    super.willUpdate(t);
  }
  connectedCallback() {
    super.connectedCallback(), this.hasAttribute("role") || this.setAttribute("role", "meter");
  }
  firstUpdated() {
    this.initThresholds();
  }
  updated(t) {
    var r;
    if ((r = super.updated) == null || r.call(this, t), !this.thresholds)
      return;
    this.setAttribute("aria-valuemin", String(this.min)), this.setAttribute("aria-valuemax", String(this.max)), this.setAttribute("aria-valuenow", String(this.value));
    const e = Number(this.value.toFixed(this.valuePrecision)).toLocaleString("en-US");
    this.setAttribute("aria-valuetext", this.label ? `${e} ${this.label}` : e), this.label && this.setAttribute("aria-label", this.label);
  }
  get ticks() {
    return this._ticks;
  }
  set ticks(t) {
    if (this.tickAttr = t, !this.thresholds)
      return;
    let e;
    if (!t || t === "thresholds")
      e = this.thresholds.ticks, t = "thresholds";
    else if (H.snum(t) || !t.includes(",")) {
      e = [];
      let s = Number(t), i = this.spread / s;
      for (let n = this.min; n < this.max; n += i) {
        let l = Number(n.toFixed(this.valuePrecision));
        e.push(l);
      }
      e.push(this.max), e = Array.from(new Set(e));
    } else
      e = t.split(",").map((s) => Number(s)).filter((s) => isFinite(s));
    let r = [];
    if (t !== "thresholds" && isFinite(this.minorTicks)) {
      let s = this.minorTicks;
      e.slice(0, e.length - 1).forEach((i, n) => {
        let l = e[n + 1], c = (l - i) / s;
        for (let u = i + c; u < l; u += c)
          r.push({ v: u, d: this.val2Deg(u) });
      });
    }
    this._minor = r, this._ticks = e.map((s) => ({ d: this.val2Deg(s), v: s }));
  }
  get minor() {
    return this._minor ?? [];
  }
  get min() {
    var t;
    return (t = this.thresholds) == null ? void 0 : t.dataItem.min;
  }
  get max() {
    var t;
    return (t = this.thresholds) == null ? void 0 : t.dataItem.max;
  }
  get tickSize() {
    return S((9 + this.size / 33).toFixed(1));
  }
  get transform() {
    return (t, e = !0, r = !0) => (r && (t > 0 ? t = 0 - t : t = Math.abs(t)), `${r ? "scale(-1, 1)" : ""} translateX(-100%) translateY(-50%) rotate(${t}deg)`);
  }
  get val2Deg() {
    return (t) => {
      let e = 270, r = 1 - (t - this.min) / this.spread;
      return Math.max(0, Math.min(e, r * e)) % 360 - 136;
    };
  }
  get spread() {
    var t;
    return (t = this.thresholds) == null ? void 0 : t.dataItem.spread;
  }
  get outerClass() {
    return {
      "outer-gauge": !0,
      "no-lighting": this.plain
    };
  }
  get outerStyle() {
    let { size: t, setDynamicOuterColor: e } = this, r = {
      height: S(t),
      width: S(t),
      padding: S((t / 40).toFixed(1))
    };
    return e && (r["--outer-color"] = this.valueColor), r;
  }
  get flipClass() {
    return (t, e) => ({
      flip: !t || e && t === this.ticks.length - 1,
      tick: !0,
      maj: e,
      minor: !e
    });
  }
  get labelClass() {
    return {
      lbl: !0,
      plain: !this.label
    };
  }
  get tickAt() {
    return (t) => {
      if (this.tickLabels)
        return this.tickLabels.split(",")[t];
      let e = this.ticks[t];
      return (Math.round(e.v * 10) / 10).toLocaleString();
    };
  }
  get fontSize() {
    return {
      fontSize: this.tickSize
    };
  }
  get labelStyle() {
    const { valueColor: t, fontSize: e } = this;
    return {
      boxShadow: this.plain ? "none" : `inset 0 -4px 8px ${t}`,
      outline: this.plain ? `2px solid ${t}` : "none",
      paddingBottom: S(3),
      borderRadius: this.plain ? ".41em" : ".5em",
      ...e
    };
  }
  get dialGradient() {
    return { background: `conic-gradient(from 181deg, rgba(1,1,1,0) 12%, ${this.thresholds.scaledStops(this.min, this.max, 0.75, 0.125).join(", ")}, rgba(1,1,1,0) 88%)` };
  }
  get tickStyle() {
    return (t, e) => {
      let { tickSize: r, transform: s, ticks: i } = this;
      return {
        fontSize: r,
        transform: s(t.d, !0, !(e === 0 || e === i.length - 1))
      };
    };
  }
  get valueColor() {
    const { thresholds: t, value: e } = this;
    return t.getColor(t.dataItem.pctAtVal(e));
  }
  render() {
    if (!this.thresholds)
      return v``;
    const {
      dialGradient: t,
      flipClass: e,
      labelStyle: r,
      outerStyle: s,
      fontSize: i,
      value: n,
      outerClass: l,
      labelClass: o,
      label: c,
      valuePrecision: u,
      tickStyle: d,
      tickAt: b,
      ticks: g,
      minor: w,
      val2Deg: P
    } = this, T = { transform: `rotate(${P(n)}deg)` };
    return v`
      <div class=${M(l)} style=${x(s)}>
        <div class="gauge-wrap">
          ${g == null ? void 0 : g.map((D, $) => v`
            <div class="${M(e($, !0))}" style="${x(d(D, $))}" v="${b($)}"></div>`)}
          ${w == null ? void 0 : w.map((D, $) => v`
            <div class="${M(e($, !1))}" style="${x(d(D, $))}" v=""></div>`)}


          <div class="hand" style="${x(T)}"></div>
          <div class="dial">
            <div class="color-band" style="${x(t)}"></div>
            <div class="dial-border"></div>
            <div class="${M(o)}">
              <span style="${x(r)}">
                <strong style="${x(i)}">
                  ${Number(n.toFixed(u)).toLocaleString("en-US")}
                </strong><br>${c}

              </span>
        </div>
      </div>
    </div>
  </div>
    `;
  }
}
B(E, "styles", G), B(E, "properties", {
  size: { type: Number },
  //50-1000
  scaleValues: { type: String },
  //0,10, 40, 65, 90,100
  scaleColors: { type: String },
  //blue, aqua, green, yellow, red
  value: { type: Number },
  //50
  fluidColors: { type: Boolean },
  //false
  label: { type: String },
  //RPM
  ticks: { type: String },
  //thresholds, auto, or csv: 20,40,60,80
  tickLabels: { type: String },
  // optional
  thresholds: { type: Object },
  minorTicks: { type: Number },
  plain: { type: Boolean },
  valuePrecision: { type: Number },
  setDynamicOuterColor: { type: Boolean },
  options: { type: Object }
});
class Q extends E {
}
customElements.define("live-gauge", Q);
customElements.define("lit-gauge", class extends E {
});
export {
  E as LitGauge,
  Q as LiveGauge
};
