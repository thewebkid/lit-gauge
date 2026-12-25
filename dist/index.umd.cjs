(function(g,u){typeof exports=="object"&&typeof module<"u"?u(exports,require("lit"),require("lit/directives/class-map.js"),require("lit/directives/style-map.js"),require("lit/directives/guard.js")):typeof define=="function"&&define.amd?define(["exports","lit","lit/directives/class-map.js","lit/directives/style-map.js","lit/directives/guard.js"],u):(g=typeof globalThis<"u"?globalThis:g||self,u(g["lit-gauge"]={},g.Lit,g.LitDirectives.classMap,g.LitDirectives.styleMap,g.LitDirectives.guard))})(this,function(g,u,$,F,dt){"use strict";var Ct=Object.defineProperty;var Tt=(g,u,$)=>u in g?Ct(g,u,{enumerable:!0,configurable:!0,writable:!0,value:$}):g[u]=$;var Q=(g,u,$)=>(Tt(g,typeof u!="symbol"?u+"":u,$),$);const ut=u.css`
  :host {
    display: inline-block;
    width: var(--_lg-width);
    height: var(--_lg-height);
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
    --needle-width: 2px;
    --pivot-size: 8%;
    --tick-length: 5%;
    --tick-label-offset: 0px;
    /* used by the band and landscape variants */
    --band-border-color: rgba(255, 255, 255, .65);
    --band-border-width: 1px;
    --host-background: transparent;
  }
  :host([hidden]) {
    display: none;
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
    display: block; /* keeps the host baseline at its bottom edge */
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
  :host .hand.needle {
    width: var(--needle-width);
    left: calc(50% - var(--needle-width) / 2);
    clip-path: none;
    box-shadow: none;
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
    bottom: calc(91% + var(--tick-label-offset));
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
    bottom: calc(92.5% + var(--tick-label-offset));
  }
  :host .tick:after {
    content: '';
    position: absolute;
    background-color: var(--tick-color);
    width: 1px;
    height: var(--tick-length);
    bottom: 80%;
  }
  :host .tick.minor:after {
    width: .7px;
    height: calc(var(--tick-length) / 2);
    bottom: 82.2%;
    background-color: var(--minor-tick-color, var(--tick-color));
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
    height: var(--pivot-size);
    width: var(--pivot-size);
    position: absolute;
    display: inline-block;
    top: 50%;
    left: 50%;
    margin: calc(var(--pivot-size) / -2);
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
`,bt=u.css`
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
`,y=s=>S(255,Math.round(Number(s))),w=s=>y(s*255),x=s=>S(1,s/255),S=(s,t)=>Math.max(0,Math.min(s,t)),mt=s=>s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4),ft=s=>s<=.0031308?12.92*s:1.055*Math.pow(s,1/2.4)-.055,pt=s=>{s=(s%360+360)%360;const t=1-Math.abs(s/60%2-1);return s<60?[1,t,0]:s<120?[t,1,0]:s<180?[0,1,t]:s<240?[0,t,1]:s<300?[t,0,1]:[1,0,t]},_=(s,t,e)=>{let r=t-s;return r>180?r-=360:r<-180&&(r+=360),(s+r*e+360)%360},B=s=>Math.round(s*1e3)/1e3,j=(s,t)=>[s[0][0]*t[0]+s[0][1]*t[1]+s[0][2]*t[2],s[1][0]*t[0]+s[1][1]*t[1]+s[1][2]*t[2],s[2][0]*t[0]+s[2][1]*t[1]+s[2][2]*t[2]],D=s=>s===void 0?1:(typeof s=="string"&&s.indexOf("%")>0&&(s=Number(s.split("%")[0])/100),s=Number(Number(s).toFixed(3)),isNaN(s)?1:S(1,s)),U={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#00FFFF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000000",blanchedalmond:"#FFEBCD",blue:"#0000FF",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#00FFFF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#FF00FF",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#00FF00",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#FF00FF",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#FF0000",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFFFFF",whitesmoke:"#F5F5F5",yellow:"#FFFF00",yellowgreen:"#9ACD32"};class c{constructor(t,e,r,n){return c.isBaseConstructor(t)?(this.r=y(t.r),this.g=y(t.g),this.b=y(t.b),t.a!==void 0&&(this.a=D(t.a)),this):c.parse(t,e,r,n)}static parse(t,e,r,n){if(c.isBaseConstructor(t))return new c(t);if(e!==void 0&&r!==void 0){let i=y(t);return e=y(e),r=y(r),n!==void 0&&(n=D(n)),new c({r:i,g:e,b:r,a:n})}if(Array.isArray(t))return c.fromArray(t);if(typeof t=="string"){let i;if(e!==void 0&&Number(e)<=1&&Number(e)>=0&&(i=Number(e)),t.startsWith("#"))return c.fromHex(t,i);if(U[t.toLowerCase()])return c.fromNamed(t,i);if(t.startsWith("rgb"))return c.fromRgbString(t);if(t==="transparent"){let a,o,l,h;return a=o=l=h=0,new c({r:a,g:o,b:l,a:h})}else return null}else if(typeof t=="object")return t.a!==void 0&&(this.a=D(t.a)),t.h!==void 0?t.l!==void 0&&t.c!==void 0?c.fromOklch(t):t.v!==void 0?c.fromHsv(t):t.l!==void 0?c.fromHsl(t):t.w!==void 0?c.fromHwb(t):null:t.c!==void 0?c.fromCMYK(t):this;return c.fromArray([0,0,0])}static isBaseConstructor(t){return typeof t=="object"&&t.r!==void 0&&t.g!==void 0&&t.b!==void 0}static fromNamed(t,e){return c.fromHex(U[t.toLowerCase()],e)}static fromArray(t){t=t.filter(r=>r!==""&&isFinite(r));const e={r:y(t[0]),g:y(t[1]),b:y(t[2])};return t[3]!==void 0&&(e.a=D(t[3])),new c(e)}static fromHex(t,e){t=t.replace("#",""),(t.length===3||t.length===4)&&(t=t.split("").map(n=>n+n).join(""));let r=t.match(/[A-Za-z0-9]{2}/g).map(n=>parseInt(n,16));return r.length===4?r[3]/=255:e!==void 0&&(r[3]=e),c.fromArray(r)}static fromRgbString(t){if(t.includes(","))return c.fromArray(t.split("(")[1].split(")")[0].split(","));const e=t.replace("/"," ").split("(")[1].replace(")","").split(" ").filter(r=>r!==""&&isFinite(Number(r)));return c.fromArray(e)}static fromHsv({h:t,s:e,v:r}){e=e/100,r=r/100;const n=Math.floor(t/60%6),i=t/60-n,a=r*(1-e),o=r*(1-i*e),l=r*(1-(1-i)*e),d=[[r,l,a],[o,r,a],[a,r,l],[a,o,r],[l,a,r],[r,a,o]][n].map(b=>Math.round(b*256));return new c({r:y(d[0]),g:y(d[1]),b:y(d[2])})}static fromHsl({h:t,s:e,l:r}){e/=100,r/=100;const n=(1-Math.abs(2*r-1))*e,i=n*(1-Math.abs(t/60%2-1)),a=r-n/2;let o=0,l=0,h=0;return 0<=t&&t<60?(o=n,l=i,h=0):60<=t&&t<120?(o=i,l=n,h=0):120<=t&&t<180?(o=0,l=n,h=i):180<=t&&t<240?(o=0,l=i,h=n):240<=t&&t<300?(o=i,l=0,h=n):300<=t&&t<360&&(o=n,l=0,h=i),new c({r:w(a+o),g:w(a+l),b:w(a+h)})}static fromCMYK({c:t,m:e,y:r,k:n,a:i}){n=Number(n)/100;const a=o=>w(1-Math.min(1,Number(o)/100*(1-n)+n));return new c({r:a(t),g:a(e),b:a(r),a:i})}static fromHwb({h:t,w:e,b:r,a:n}){e=Number(e)/100,r=Number(r)/100;let i;if(e+r>=1){const a=e/(e+r);i=[a,a,a]}else{const a=pt(Number(t)),o=1-e-r;i=a.map(l=>l*o+e)}return new c({r:w(i[0]),g:w(i[1]),b:w(i[2]),a:n})}static fromOklch({l:t,c:e,h:r,a:n}){t=S(1,Number(t)),e=Math.max(0,Number(e)),r=Number(r)%360;const i=r*Math.PI/180,a=e*Math.cos(i),o=e*Math.sin(i),l=t+.3963377774*a+.2158037573*o,h=t-.1055613458*a-.0638541728*o,d=t-.0894841775*a-1.291485548*o,b=[l**3,h**3,d**3],m=j([[4.0767416621,-3.3077115913,.2309699292],[-1.2684380046,2.6097574011,-.3413193965],[-.0041960863,-.7034186147,1.707614701]],b).map(p=>y(255*ft(Math.max(0,p))));return new c({r:m[0],g:m[1],b:m[2],a:D(n)})}get alpha(){return this.a===void 0?1:this.a}get rgb(){return[this.r,this.g,this.b]}get rgba(){return[this.r,this.g,this.b,this.alpha]}get rgbObj(){let{r:t,g:e,b:r}=this;return{r:t,g:e,b:r,a:this.alpha}}get css(){return this.rgbString}get rgbString(){return this.a===void 0?`rgb(${this.rgb.join(",")})`:`rgba(${this.rgba.join(",")})`}get rgbaString(){return`rgba(${this.rgba.join(",")})`}get hex(){return`#${this.rgb.map(t=>t.toString(16).padStart(2,"0")).join("")}`.toUpperCase()}get hexa(){return this.rgbaHex}get rgbaHex(){let t=this.rgba;return t[3]=w(t[3]),`#${t.map(e=>e.toString(16).padStart(2,"0")).join("")}`.toUpperCase()}get hsv(){const t=x(this.r),e=x(this.g),r=x(this.b),n=Math.min(t,e,r),i=Math.max(t,e,r);let a;const o=i,l=i-n;l===0?a=0:i===t?a=60*((e-r)/l)%360:i===e?a=60*((r-t)/l)+120:i===r?a=60*((t-e)/l)+240:a=0,a<0&&(a+=360);const h=i===0?0:1-n/i;return{h:Math.round(a),s:Math.round(h*100),v:Math.round(o*100),a:this.alpha}}get hsla(){return this.hsl}get hsva(){return this.hsv}get hsl(){const t=x(this.r),e=x(this.g),r=x(this.b),n=Math.max(t,e,r),i=Math.min(t,e,r);let a,o;const l=(n+i)/2;if(n===i)a=o=0;else{const h=n-i;switch(o=l>.5?h/(2-n-i):h/(n+i),n){case t:a=(e-r)/h+(e<r?6:0);break;case e:a=(r-t)/h+2;break;case r:a=(t-e)/h+4;break}a/=6}return{h:Math.round(a*360),s:Math.round(o*100),l:Math.round(l*100),a:this.alpha}}get cmyk(){let t,e,r,n;const i=parseFloat(this.r)/255,a=parseFloat(this.g)/255,o=parseFloat(this.b)/255;n=1-Math.max(i,a,o),n===1?t=e=r=0:(t=(1-i-n)/(1-n),e=(1-a-n)/(1-n),r=(1-o-n)/(1-n)),t=Math.round(100*t),e=Math.round(100*e),r=Math.round(100*r),n=Math.round(100*n);const l={c:t,m:e,y:r,k:n};return this.a!==void 0&&(l.a=this.alpha),l}get cmyka(){return this.cmyk}get hwba(){return this.hwb}get hwb(){const t=x(this.r),e=x(this.g),r=x(this.b),n=Math.max(t,e,r),i=Math.min(t,e,r),a=Math.round(i*100),o=Math.round((1-n)*100);return{h:this.hsl.h,w:a,b:o,a:this.alpha}}get oklch(){const{r:t,g:e,b:r,a:n}=this,a=[t/255,e/255,r/255].map(mt),l=j([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]],a).map(Math.cbrt),[h,d,b]=j([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]],l),f=Math.sqrt(d**2+b**2);let m=Math.atan2(b,d)*180/Math.PI;return m<0&&(m+=360),{l:h,c:f,h:m,a:n}}get oklchString(){const{l:t,c:e,h:r}=this.oklch;return`oklch(${B(t)} ${B(e)} ${B(r)})`}get oklchaString(){const{l:t,c:e,h:r,a:n}=this.oklch;return`oklch(${B(t)} ${B(e)} ${B(r)} / ${n})`}get hslString(){const t=this.hsl;return`hsl(${t.h}, ${t.s}%, ${t.l}%)`}get hslaString(){const t=this.hsl;return`hsla(${t.h}, ${t.s}%, ${t.l}%, ${t.a})`}get hsvString(){const{h:t,s:e,v:r}=this.hsv;return`hsv(${t}, ${e}%, ${r}%)`}get cmykString(){const t=this.cmyk;return`cmyk(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%)`}get cmykaString(){const t=this.cmyk;return`cmyka(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%, ${t.a})`}get hwbString(){const{h:t,w:e,b:r}=this.hwb;return`hwb(${t} ${e}% ${r}%)`}get hwbaString(){const{h:t,w:e,b:r,a:n}=this.hwb;return`hwb(${t} ${e}% ${r}% / ${n})`}get isGrayScale(){return this.r===this.g&&this.g===this.b}toString(t="rgb",e={}){const r=!!e.modern;if(t==="hwb"||t==="hwba"){const{h:n,w:i,b:a}=this.hwb,o=this.alpha,l=this.a!==void 0;return r?l||t==="hwba"?`hwb(${n} ${i}% ${a}% / ${o})`:`hwb(${n} ${i}% ${a}%)`:l||t==="hwba"?`hwb(${n}, ${i}%, ${a}%, ${o})`:`hwb(${n}, ${i}%, ${a}%)`}if(r&&(t==="rgb"||t===void 0))return this.a===void 0?`rgb(${this.r} ${this.g} ${this.b})`:`rgb(${this.r} ${this.g} ${this.b} / ${this.alpha})`;if(r&&(t==="hsl"||t==="hsla")){const n=this.hsl;return this.a===void 0&&t==="hsl"?`hsl(${n.h} ${n.s}% ${n.l}%)`:`hsl(${n.h} ${n.s}% ${n.l}% / ${n.a})`}switch(t){case"rgb":return this.rgbString;case"hex":return this.hex;case"rgbaHex":return this.hexa;case"hsl":return this.hslString;case"hsla":return this.hslaString;case"hsv":return this.hsvString;case"cmyk":return this.cmykString;case"cmyka":return this.cmykaString;case"oklch":return this.oklchString;case"oklcha":return this.oklchaString;default:return this.rgbString}}mix(t,e=.5,r="rgb"){if(r==="oklch"){const o=this.oklch,l=c.parse(t).oklch,h=D(e);return c.fromOklch({l:o.l+(l.l-o.l)*h,c:o.c+(l.c-o.c)*h,h:_(o.h,l.h,h),a:this.alpha+(c.parse(t).alpha-this.alpha)*h})}if(r==="hsl"){const o=this.hsl,l=c.parse(t).hsl,h=D(e);return c.fromHsl({h:_(o.h,l.h,h),s:o.s+(l.s-o.s)*h,l:o.l+(l.l-o.l)*h,a:this.alpha+(c.parse(t).alpha-this.alpha)*h})}const n=this.rgba;n[3]=w(n[3]);const i=c.parse(t).rgba;i[3]=w(i[3]),e=D(e);const a=n.map((o,l)=>{const h=i[l],d=h<o,b=d?o-h:h-o,f=Math.round(b*e);return d?o-f:f+o});return a[3]=x(a[3]),c.fromArray(a)}adjustSatLum(t,e,r){const n=this.hsl;let i=n[t],a=(r?i:100-i)*e;return n[t]=S(100,r?i-a:i+a),n.a=this.a,c.parse(n)}lighten(t,e="hsl"){if(e==="oklch"){const r=this.oklch;return c.fromOklch({l:S(1,r.l+(1-r.l)*t),c:r.c,h:r.h,a:this.alpha})}return this.adjustSatLum("l",t,!1)}darken(t,e="hsl"){if(e==="oklch"){const r=this.oklch;return c.fromOklch({l:S(1,r.l-r.l*t),c:r.c,h:r.h,a:this.alpha})}return this.adjustSatLum("l",t,!0)}saturate(t,e=!1,r="hsl"){if(r==="oklch"){const n=this.oklch,i=e?n.c*(1-Math.abs(t)):n.c*(1+t);return c.fromOklch({l:n.l,c:Math.max(0,i),h:n.h,a:this.alpha})}return t===0?this:(t<0&&(e=!0,t=-t),this.adjustSatLum("s",t,e))}desaturate(t,e="hsl"){if(e==="oklch"){const i=this.oklch;return c.fromOklch({l:i.l,c:Math.max(0,i.c*(1-t)),h:i.h,a:this.alpha})}const{h:r,l:n}=this.hsl;return t>=1?c.fromHsl({h:r,l:n,s:0}):c.fromHsl({h:r,l:n,s:S(100,n*(1-t))})}grayscale(){return this.desaturate(1)}rotate(t){return this.hue(t)}hue(t){const e=this.hsl;return e.h=Math.round(e.h+t)%360,e.a=this.a,c.parse(e)}fadeIn(t,e){let r=this.alpha;const{r:n,g:i,b:a}=this;let o=(1-r)*t;return r=e?r-o:r+o,c.parse({r:n,g:i,b:a,a:r})}fadeOut(t){return this.fadeIn(t,!0)}negate(){let t=this.rgb.map(e=>255-e);return this.a!==void 0&&t.push(this.alpha),c.fromArray(t)}toAlpha(t){return c.parse({...this.rgbObj,a:t})}toHSVSaturation(t){return c.parse({...this.hsv,s:t})}toHSLSaturation(t){return c.parse({...this.hsl,s:t})}toLuminance(t){return c.parse({...this.hsl,l:t})}toHue(t){return c.fromHsl({...this.hsl,h:t%360})}toValue(t){return c.parse({...this.hsv,v:t})}toOklchLightness(t){const e=this.oklch;return e.l=S(1,Number(t)),c.fromOklch(e)}toChroma(t){const e=this.oklch;return e.c=Math.max(0,Number(t)),c.fromOklch(e)}getShades(t=10,e="hsl",r=.95,n=.05){if(t<2)return[this];const i=[],a=(r-n)/(t-1);if(e==="hsl"){const{h:o,s:l}=this.hsl;for(let h=0;h<t;h++){const d=r*100-h*a*100;i.push(c.fromHsl({h:o,s:l,l:d}))}}else{const{h:o,c:l,a:h}=this.oklch;for(let d=0;d<t;d++){const b=r-d*a;i.push(c.fromOklch({l:b,c:l,h:o,a:h}))}}return i}get relativeLuminance(){const t=e=>{const r=e/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)};return .2126*t(this.r)+.7152*t(this.g)+.0722*t(this.b)}contrast(t){const e=this.relativeLuminance,r=c.parse(t).relativeLuminance,[n,i]=e>=r?[e,r]:[r,e];return(n+.05)/(i+.05)}isReadable(t,{level:e="AA",size:r="normal"}={}){const n=this.contrast(t);return e==="AAA"?r==="large"?n>=4.5:n>=7:r==="large"?n>=3:n>=4.5}equals(t){const e=c.parse(t);return this.r===e.r&&this.g===e.g&&this.b===e.b&&this.alpha===e.alpha}complementary(){return[this,this.hue(180)]}analogous(t=30){return[this.hue(-t),this,this.hue(t)]}triadic(){return[this,this.hue(120),this.hue(240)]}tetradic(t=60){return[this,this.hue(t),this.hue(180),this.hue(180+t)]}static nearestNamed(t){const e=t instanceof c?t:c.parse(t);let r=null,n=1/0;for(const[i,a]of Object.entries(U)){const o=c.fromHex(a),l=(o.r-e.r)**2+(o.g-e.g)**2+(o.b-e.b)**2;l<n&&(n=l,r=i)}return r}nearestNamed(){return c.nearestNamed(this)}}const tt=s=>{try{return s!=null&&s.constructor&&s.constructor.name.toLowerCase()}catch{return console.warn({noonemadeyou:s}),"undefinable"}},M=(s,t)=>t===null?s==="null"||s==="nullOrUndef":t===void 0?s==="undefined"||s==="nullOrUndef":typeof t===s&&tt(t)===s,et=["boolean","number","string","array","object","date","function","null","undefined","nullOrUndef"],q={boolean:s=>M("boolean",s),bool:s=>M("boolean",s),number:s=>M("number",s),string:s=>M("string",s),array:s=>Array.isArray(s),object:s=>M("object",s),date:s=>tt(s)==="date"&&typeof s=="object",function:s=>M("function",s),null:s=>M("null",s),undefined:s=>M("undefined",s),nullOrUndef:s=>M("nullOrUndef",s),primitive:s=>et.slice(0,3).includes(typeof s),custom:s=>!gt(s),snum:s=>s!=null&&s!==""&&!isNaN(Number(s))},gt=s=>et.find(t=>q[t](s));class G{constructor(t=null,e=null){this.min=t,this.max=e}static create(t,e=null,r=null,n){e=e??Math.min(...t),r=r??Math.max(...t);let i=new G(e,r);return i.val=n,i}get spread(){return this.max-this.min}get valAtPct(){return t=>this.min+this.spread*t}get pctAtVal(){return t=>(t-this.min)/this.spread}get pct(){return(this._val-this.min)/this.spread}get cssPct(){return`${(this.pct*100).toFixed(1)}%`}get val(){return this._val}set val(t){this._val=t}}const kt=(s,t)=>{let e=!1;return s.split(",").length<2?(t("scale","invalid scaleValues attribute string"),null):s.split(",").map((r,n)=>(r=r.trim(),n||(e=r.endsWith("%")),r.endsWith("%")?(n&&!e&&t("scale","Error: mixture of percent and number values found in scaleValues"),r=Number(r.replace("%",""))/100,(r<0||r>100)&&t("scale","Percentage scale values must begin with 0% and end with 100%")):(n&&e&&t("scale","Error: mixture of percent and number values found in scaleValues"),r=Number(r)),isNaN(r)&&t("scale","Error parsing scale values. Enter comma-separated scale from low to high. Append with % for a percent scale"),r))};class W{constructor(t,{fluid:e,reversed:r,dataItem:n}={}){this.fluid=e,this.reversed=r,this.dataItem=n,this.initInputs(t)}static fromScaleAttributes(t,e){let{values:r,colors:n,min:i,max:a,fluid:o}=t,l=!0,h=(b,f)=>{l=!1,e(b,f)};if(r=Array.isArray(r)?r:kt(r,h),!l)return null;const d=G.create(r,i,a);if(n=Array.isArray(n)?n.map(b=>c.parse(b)):n.split(",").map(b=>c.parse(b.trim())),n.length===r.length-1){let b=n.map((f,m)=>({color:f,pos:d.pctAtVal(r[m])}));return new W(b,{fluid:o,dataItem:d})}else h("scale","colors.length should be scaleValues.length - 1.")}initInputs(t){let e=Array.isArray(t[0])?[...t].map(r=>({pos:Number(r[0]),color:c.parse(r[1]),lbl:r[2]})):[...t];try{e=yt(e,"pos"),this.reversed&&(e=e.reverse()),this.inputs=e.map((r,n)=>(r.index=n,r))}catch(r){console.warn({inputsSort:r,inputs:e})}}addThreshold(t,e){e||(e=this.getColor(t)),this.initInputs([...this.inputs,{pos:t,color:e,lbl:""}])}removeThreshold(t){let e=[...this.inputs];e.splice(e.findIndex(r=>r.pos===t),1),this.initInputs(e)}get spread(){return this.dataItem.spread}get posFromVal(){return t=>{if(q.nullOrUndef(t))return this.dataItem.pct;let{min:e,max:r}=this.dataItem,n=(t-e)/(r-e);return Math.max(0,Math.min(n,1))}}getColor(t,e){var f;if(e&&(t=this.posFromVal(t)),isNaN(t))return"#ccc";let r=this.stops.findIndex(m=>m.pos>=t);if(t<=0||!r)return this.colors[0];if(r===-1)return this.colors[this.colors.length-1];let n=Math.max(0,r-1);if(!this.fluid)return(f=this.stops[n])==null?void 0:f.color;let{stops:i,positions:a}=this,o=i[r].color,l=i[n].color,h=i[r].pos,d=i[n].pos,b=(t-h)/(d-h);return isNaN(b)&&console.warn({p1:h,p2:d,pos:t,positions:a,i1:r,i2:n}),c.parse(o).mix(l,b)}get valFromPos(){return t=>{var e;return(e=this.dataItem)!=null&&e.valAtPct?this.dataItem.valAtPct(t):t*100}}get ranges(){let t=[...this.positions],e=[...this.inputs];return t.map((n,i)=>{let a=n,o=t[i+1]??1,l=e[i].color;return{posFrom:1-o,posTo:1-a,color:l,lbl:e[i].lbl,from:o,to:a,limit:t[i-1]??0,size:o-a}})}get ticks(){return[...this.positions.map(t=>this.valFromPos(t)),this.dataItem.max]}get positions(){return this.inputs.map(t=>t.pos)}get colors(){return this.inputs.map(t=>t.color)}get stops(){let{inputs:t,fluid:e}=this;if(t=[...t,{pos:1,color:t[t.length-1].color}],e){t.length-1;const r=n=>{var l;let i=t[n].pos;if(i===1)return i;let o=(((l=t[n+1])==null?void 0:l.pos)??1)-i;return i+o/2};return this.inputs.map((n,i)=>({color:n.color,pos:r(i)}))}return this.inputs.flatMap(({color:r,pos:n},i)=>{var a;return[{color:r,pos:n},{color:r,pos:((a=this.inputs[i+1])==null?void 0:a.pos)??1}]})}get scaledStops(){return(t,e,r=1,n=0)=>{let i=this.dataItem.min-t,a=e-this.dataItem.max,o=this.spread+a+i,l=this.stops.map(m=>this.valFromPos(m.pos));l[0]=t,this.fluid&&l.push(this.dataItem.max);let h=l.map(m=>m-t),d=[...this.stops];if(this.fluid){let m={color:d[d.length-1].color,pos:1};d.push(m)}let b=h.map(m=>n+m/o*r);return d.map((m,p)=>`${m.color} ${(b[p]*100).toFixed(1)}%`)}}get stopCss(){return this.stops.map(({color:t,pos:e})=>`${t} ${(e*100).toFixed(1)}%`).join(", ")}}const yt=(s,t)=>s.sort((e,r)=>{let n=t===void 0?e:e[t],i=t===void 0?r:r[t];if(!isNaN(n)&&!isNaN(i))return n-i;if(typeof n=="string"&&typeof i=="string")return n<i?-1:n>i?1:0}),A=s=>`${s}px`,Ft=(s,t)=>(t&&(s=s>0?0-s:Math.abs(s)),`${t?"scale(-1, 1)":""} translateX(-100%) translateY(-50%) rotate(${s}deg)`),vt=s=>{const{width:t}=s.dimensions,e={height:A(t),width:A(t),padding:A((t/40).toFixed(1))};return s.setDynamicOuterColor&&s.hasValue&&(e["--outer-color"]=s.valueColor),e},rt=(s,t,e)=>({flip:!t||e&&t===s.ticks.length-1,tick:!0,maj:e,minor:!e}),st=(s,t,e)=>({fontSize:s.tickSize,transform:Ft(t.d,!(e===0||e===s.ticks.length-1))}),$t=s=>{const{valueColor:t,plain:e}=s;return{boxShadow:e?"none":`inset 0 -4px 8px ${t}`,outline:e?`2px solid ${t}`:"none",paddingBottom:A(3),borderRadius:e?".41em":".5em",fontSize:s.tickSize}},wt=s=>({background:`conic-gradient(from 181deg, rgba(1,1,1,0) 12%, ${s.thresholds.scaledStops(s.min,s.max,.75,.125).join(", ")}, rgba(1,1,1,0) 88%)`}),xt=s=>{if(!s.hasValue)return u.nothing;const t={hand:!0,needle:s.effectiveHand==="needle"},e={transform:`rotate(${s.val2Deg(s.numericValue)}deg)`};return u.html`<div class=${$.classMap(t)} style=${F.styleMap(e)}></div>`},At=s=>{const{ticks:t,minor:e,tickAt:r,label:n,tickSize:i,plain:a}=s;return u.html`
      <div class=${$.classMap({"outer-gauge":!0,"no-lighting":a})} style=${F.styleMap(vt(s))}>
        <div class="gauge-wrap">
          ${t==null?void 0:t.map((o,l)=>u.html`
            <div class="${$.classMap(rt(s,l,!0))}" style="${F.styleMap(st(s,o,l))}" v="${r(l)}"></div>`)}
          ${e==null?void 0:e.map((o,l)=>u.html`
            <div class="${$.classMap(rt(s,l,!1))}" style="${F.styleMap(st(s,o,l))}" v=""></div>`)}


          ${xt(s)}
          <div class="dial">
            <div class="color-band" style="${F.styleMap(wt(s))}"></div>
            <div class="dial-border"></div>
            <div class="${$.classMap({lbl:!0,plain:!n})}">
              <span style="${F.styleMap($t(s))}">
                <strong style="${F.styleMap({fontSize:i})}">
                  ${s.displayValue}
                </strong><br>${n}

              </span>
        </div>
      </div>
    </div>
  </div>
    `},P=60,St=.004,nt=.05,k=s=>Math.round(s*100)/100,v=(s,t,e,r)=>{const n=r*Math.PI/180;return[k(s+e*Math.sin(n)),k(t-e*Math.cos(n))]},Y=(s,t,e,r,n)=>{const i=Math.abs(n-r)>180?1:0,a=n>r?1:0;return`M ${v(s,t,e,r)} A ${k(e)} ${k(e)} 0 ${i} ${a} ${v(s,t,e,n)}`},Mt=s=>{if(s.fluid)return Array.from({length:P},(e,r)=>({from:r/P,to:(r+1)/P,color:`${s.getColor((r+.5)/P)}`}));const{inputs:t}=s;return t.map(({pos:e,color:r},n)=>{var i;return{from:e,to:((i=t[n+1])==null?void 0:i.pos)??1,color:`${r}`}})},H=(s,t,e)=>{const{thresholds:r,effectiveVariant:n,dimensions:i}=s;return dt.guard([r,r.fluid,n,i.width],()=>{const a=Mt(r),o=a.length-1;return u.svg`
      <g class="band" style="--_band-width: ${A(k(e))}">
        <path class="band-edge" d=${t(0,1)}></path>
        <path class="band-edge cap" d=${t(0,-nt)}></path>
        <path class="band-edge cap" d=${t(1,1+nt)}></path>
        ${a.map(({from:l,to:h,color:d},b)=>u.svg`
          <path class="band-segment" stroke=${d} d=${t(l,b===o?h:Math.min(1,h+St))}></path>`)}
      </g>`})},R=(s,t,e)=>{var n;const r=i=>a=>{const[o,l]=t(a,-e),[h,d]=t(a,e);return u.svg`<line class=${i?"mark minor":"mark"} x1=${o} y1=${l} x2=${h} y2=${d}></line>`};return u.svg`
    <g style="--_reach: ${A(k(e))}">
      ${(n=s.ticks)==null?void 0:n.map(r(!1))}
      ${s.minor.map(r(!0))}
    </g>`},K=(s,t,e,r)=>{var n;return(n=s.ticks)==null?void 0:n.map((i,a)=>u.svg`
  <g transform="translate(${v(t,e,r,i.d)}) rotate(${k(i.d)})">
    <text class="mark-label">${s.tickAt(a)}</text>
  </g>`)},Z=(s,{cx:t,cy:e,tip:r,tail:n,width:i})=>{if(!s.hasValue)return u.nothing;const a=s.val2Deg(s.numericValue),o=typeof n=="function"?n(a):n;if(s.effectiveHand==="needle"){const[m,p]=v(t,e,o,a),[E,J]=v(t,e,r,a);return u.svg`<line class="pointer needle" x1=${m} y1=${p} x2=${E} y2=${J}></line>`}const[l,h]=v(t,e,o+(r-o)*.05,a),[d,b]=v(0,0,i/2,a+90),f=[v(t,e,r,a),[k(l+d),k(h+b)],v(t,e,o,a),[k(l-d),k(h-b)]].join(" ");return u.svg`<polygon class="pointer diamond" points=${f}></polygon>`},it=(s,t)=>u.svg`<circle class="pivot" cx=${k(s)} cy=${k(t)}></circle>`,V=({width:s,height:t},{x:e,y:r,w:n,h:i})=>{const a={left:`${k(e/s*100)}%`,top:`${k(r/t*100)}%`};return n!==void 0&&(a.width=`${k(n/s*100)}%`),i!==void 0&&(a.height=`${k(i/t*100)}%`),a},C=(s,t,{stacked:e=!1,fontSize:r=s.tickSize}={})=>{const n={boxShadow:`inset 0 -4px 8px ${s.valueColor}`,fontSize:r};let i=u.nothing;return s.label&&(i=e?u.html`<br>${s.label}`:` ${s.label}`),u.html`
    <div class="lbl readout" style=${F.styleMap(t)}>
      <span style=${F.styleMap(n)}><strong>${s.displayValue}</strong>${i}</span>
    </div>`},T=(s,{under:t=u.nothing,drawing:e,readout:r,fontSize:n=s.tickSize})=>{const{width:i,height:a}=s.dimensions;return u.html`
    <div class="lg-box gauge-${s.effectiveVariant}">
      ${t}
      <svg viewBox="0 0 ${k(i)} ${k(a)}" style="font-size: ${n}" aria-hidden="true">
        ${e}
      </svg>
      ${r}
    </div>`},Dt=({width:s,height:t},e)=>{const r=e*1.55,n=t-r-e*.5,i=Math.max(0,Math.min(n-e*1.2,s/2-e*1.6));return{cx:s/2,cy:n,r:i,band:i*.2,readout:r}},Et=s=>{const{dimensions:t}=s,e=parseFloat(s.tickSize),{cx:r,cy:n,r:i,band:a,readout:o}=Dt(t,e),[l,h]=[s.val2Deg(s.min),s.val2Deg(s.max)],d=i-a/2,b=f=>l+(h-l)*f;return T(s,{under:u.html`<div class="face" style=${F.styleMap(V(t,{x:r-i,y:n-i,w:i*2,h:i}))}></div>`,drawing:u.svg`
      ${H(s,(f,m)=>Y(r,n,d,b(f),b(m)),a)}
      ${R(s,({d:f},m)=>v(r,n,d+m,f),a)}
      ${K(s,r,n,i+e*.25)}
      ${Z(s,{cx:r,cy:n,tip:i-a*.35,tail:-i*.07,width:i*.1})}
      ${it(r,n)}`,readout:C(s,{...V(t,{x:0,y:t.height-o}),right:"0"})})},Nt=22.5,Bt=({width:s,height:t})=>{const e=.8*s/(2*Math.sin(Nt*Math.PI/180));return{cx:s/2,cy:.28*t+e,r:e,band:.05*s}},Vt=s=>{const{dimensions:t}=s,e=parseFloat(s.tickSize),{cx:r,cy:n,r:i,band:a}=Bt(t),[o,l]=[s.val2Deg(s.min),s.val2Deg(s.max)],h=i-a/2,d=p=>o+(l-o)*p,b=.024*t.width,f=t.height-Math.max(2,b/4),m=p=>(n-f)/Math.cos(p*Math.PI/180);return T(s,{drawing:u.svg`
      ${H(s,(p,E)=>Y(r,n,h,d(p),d(E)),a)}
      ${R(s,({d:p},E)=>v(r,n,h+E,p),a)}
      ${K(s,r,n,i+e*.3)}
      ${Z(s,{cx:r,cy:n,tip:i+a*.6,tail:m,width:b})}`,readout:C(s,{...V(t,{x:0,y:.64*t.height}),right:"0"})})},zt=(s,t,e,r)=>{if(!s.hasValue)return u.nothing;if(s.effectiveHand==="needle")return u.svg`<line class="pointer needle" x1=${t} y1=${e-r} x2=${t} y2=${e+r}></line>`;const n=r/2;return u.svg`<polygon class="pointer diamond"
    points="${t},${e-r} ${t+n},${e} ${t},${e+r} ${t-n},${e}"></polygon>`},It=s=>{var f;const{dimensions:t}=s,e=Math.min(parseFloat(s.tickSize),t.height*.22),r=A(e.toFixed(1)),n=e*1.5,i=Math.max(0,t.width-n*2),a=t.height*.17,o=a*.9,l=e*1.05,h=l+e*.25+o,d=m=>Math.round((n+i*m)*100)/100,b=m=>d(s.pct(m));return T(s,{fontSize:r,drawing:u.svg`
      ${H(s,(m,p)=>`M ${d(m)} ${h} L ${d(p)} ${h}`,a)}
      ${R(s,({v:m},p)=>[b(m),h+p],a)}
      ${(f=s.ticks)==null?void 0:f.map((m,p)=>u.svg`
        <text class="mark-label" x=${b(m.v)} y=${l}>${s.tickAt(p)}</text>`)}
      ${zt(s,s.hasValue?b(s.numericValue):0,h,o)}`,readout:C(s,{...V(t,{x:0,y:h+o+2}),right:"0"},{fontSize:r})})},Lt=s=>{const{dimensions:t}=s,{width:e,height:r}=t,n=parseFloat(s.tickSize),i=n*.8,a=e-i,o=r-i,l=Math.max(0,a-n*1.35),h=l*.14,[d,b]=[s.val2Deg(s.min),s.val2Deg(s.max)],f=l-h/2,m=N=>d+(b-d)*N,p=(N,O)=>`${(N/O*100).toFixed(2)}%`,E={borderRadius:`${p(a,e)} 0 0 0 / ${p(o,r)} 0 0 0`},J=V(t,{x:a-l,y:o-l,w:l,h:l});return T(s,{under:u.html`
      <div class="bezel" style=${F.styleMap(E)}></div>
      <div class="face" style=${F.styleMap(J)}></div>`,drawing:u.svg`
      ${H(s,(N,O)=>Y(a,o,f,m(N),m(O)),h)}
      ${R(s,({d:N},O)=>v(a,o,f+O,N),h)}
      ${K(s,a,o,l+n*.25)}
      ${Z(s,{cx:a,cy:o,tip:l-h*.35,tail:0,width:l*.08})}
      ${it(a,o)}`,readout:C(s,{left:"0",top:"0"},{stacked:!0})})},at="round",Ot=300,Pt=Object.freeze(["diamond","needle"]),z=({aspectRatio:s,defaultHand:t="diamond",angleRange:e})=>{const[r,n]=e;return Object.freeze({aspectRatio:s,defaultHand:t,angleRange:Object.freeze(e),sweepDeg:Math.abs(n-r),val2Deg:i=>r+(n-r)*Math.min(1,Math.max(0,i))})},I=Object.freeze({round:z({aspectRatio:1,angleRange:[134,-136]}),semi:z({aspectRatio:1.8,angleRange:[-90,90]}),arc:z({aspectRatio:1.65,defaultHand:"needle",angleRange:[-22.5,22.5]}),bar:z({aspectRatio:3.5,angleRange:[0,0]}),corner:z({aspectRatio:1,angleRange:[-90,0]})}),Ht=Object.freeze({round:At,semi:Et,arc:Vt,bar:It,corner:Lt}),ot=s=>Object.prototype.hasOwnProperty.call(I,s)?s:at,lt=s=>I[ot(s)].aspectRatio,X=s=>Number.isFinite(Number(s))&&Number(s)>0,ht=({variant:s,size:t,width:e,height:r}={})=>{const n=lt(s);if(X(e))return{width:Number(e),height:Number(e)/n};if(X(r))return{width:Number(r)*n,height:Number(r)};const i=X(t)?Number(t):Ot;return{width:i,height:i/n}},Rt="--";class L extends u.LitElement{constructor(){super(),this.size=300,this.variant=at,this.hand="",this.scaleValues="0,10,20,70,80,90,100",this.scaleColors="#666, #888, green, yellow, orange, red",this.value=0,this.valuePrecision=0,this.ticks="10",this.minorTicks=5,this.errors=[],this.hasErrors=!1}errorHandler(t,e){console.error({[t+"Error"]:e}),this.errors.push({[t+"Error"]:e}),this.hasErrors=!0}initThresholds(){let{scaleValues:t,scaleColors:e,fluidColors:r}=this;const n={values:t,colors:e,fluid:r},i=(a,o)=>this.errorHandler(a,o);this.thresholds=W.fromScaleAttributes(n,i),this.errors.length||(this.ticks=this.tickAttr)}willUpdate(t){if(t.has("options")&&this.options){for(const[n,i]of Object.entries(this.options))n!=="options"&&(this[n]=i);this.errors=[],this.hasErrors=!1,this.initThresholds()}else this.thresholds&&(t.has("fluidColors")&&(this.thresholds.fluid=this.fluidColors),["scaleColors","scaleValues","minorTicks"].some(i=>t.has(i))?this.initThresholds():t.has("variant")&&(this.ticks=this.tickAttr));const{width:e,height:r}=this.dimensions;this.style.setProperty("--_lg-width",A(e)),this.style.setProperty("--_lg-height",A(r)),super.willUpdate(t)}styleCenterCap(){var i;const t=(i=this.shadowRoot)==null?void 0:i.querySelector("div.dial");if(!t||t===this._styledDial)return;const e=getComputedStyle(this),r=e.getPropertyValue("--pivot-color").trim();if(r){t.style.setProperty("--center-color",r),t.style.setProperty("--center-gradient","none"),t.style.setProperty("--center-shadow",r),this._styledDial=t;return}const n=c.parse(e.getPropertyValue("--hand-color").trim()||"#ddd");if(n!=null&&n.hsl){if(n.hsl.l<40){t.style.setProperty("--center-color",n.darken(.2));let{r:a,g:o,b:l}=n.lighten(.35),h=`radial-gradient(ellipse at center,
      rgba(${a}, ${o}, ${l}, 1) 0%,
      rgba(${a}, ${o}, ${l}, .8) 22%,
      rgba(0,0,0, .5) 22%,
      rgba(${a}, ${o}, ${l}, .4) 27%,
      rgba(0,0,0, .2) 100%
    )${this.plain?"":",conic-gradient(from 180deg at 50.0% 50.0%,rgba(0,0,0,0) 98.00deg,rgba(255,255,255,0.3) 103.00deg, rgba(255,255,255,0.5) 180.00deg,      rgba(255,255,255,0.3) 257.00deg,      rgba(0,0,0,0) 265.00deg    )"}`;t.style.setProperty("--center-gradient",h)}else t.style.setProperty("--center-color",n.lighten(.2));t.style.setProperty("--center-shadow",n.lighten(.2)),this._styledDial=t}}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","meter")}firstUpdated(){this.initThresholds()}updated(t){var a;if((a=super.updated)==null||a.call(this,t),!this.thresholds)return;this.styleCenterCap(),this.setAttribute("aria-valuemin",String(this.min)),this.setAttribute("aria-valuemax",String(this.max));const{hasValue:e,displayValue:r,label:n}=this;this.setAttribute("aria-valuenow",String(e?this.numericValue:this.min));let i;e?i=n?`${r} ${n}`:r:i=n?`No value for ${n}`:"No value",this.setAttribute("aria-valuetext",i),this.label?this.setAttribute("aria-label",this.label):t!=null&&t.has("label")&&this.removeAttribute("aria-label")}get ticks(){return this._ticks}set ticks(t){if(this.tickAttr=t,!this.thresholds)return;let e,r=!1;if(!t||t==="thresholds")e=this.thresholds.ticks,t="thresholds";else if(q.snum(t)||!String(t).includes(",")){e=[];let a=Number(t);if(a>0){let o=this.spread/a;for(let l=this.min;l<this.max;l+=o){let h=Number(l.toFixed(this.valuePrecision));e.push(h)}r=!0}e.push(this.max),e=Array.from(new Set(e))}else e=t.split(",").map(a=>Number(a)).filter(a=>isFinite(a));let n=[];const i=Number(this.minorTicks);r&&isFinite(i)&&i>1&&e.slice(0,e.length-1).forEach((a,o)=>{let d=(e[o+1]-a)/i;for(let b=1;b<i;b++){const f=a+d*b;n.push({v:f,d:this.val2Deg(f)})}}),this._minor=n,this._ticks=e.map(a=>({d:this.val2Deg(a),v:a}))}get minor(){return this._minor??[]}get min(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.min}get max(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.max}get effectiveVariant(){return ot(this.variant)}get effectiveHand(){return Pt.includes(this.hand)?this.hand:I[this.effectiveVariant].defaultHand}get dimensions(){const{effectiveVariant:t,size:e,width:r,height:n}=this;return ht({variant:t,size:e,width:r,height:n})}get tickSize(){return A((9+this.dimensions.width/33).toFixed(1))}get numericValue(){const{value:t}=this;if(t==null||t==="")return NaN;const e=Number(t);return Number.isFinite(e)?e:NaN}get hasValue(){return!Number.isNaN(this.numericValue)}get displayValue(){return this.hasValue?Number(this.numericValue.toFixed(this.valuePrecision)).toLocaleString("en-US"):Rt}pct(t){return Math.min(1,Math.max(0,(t-this.min)/this.spread))}get val2Deg(){return t=>I[this.effectiveVariant].val2Deg((t-this.min)/this.spread)}get spread(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.spread}get tickAt(){return t=>{if(this.tickLabels)return this.tickLabels.split(",")[t];let e=this.ticks[t];return(Math.round(e.v*10)/10).toLocaleString()}}get valueColor(){const{thresholds:t,numericValue:e}=this;return t.getColor(t.dataItem.pctAtVal(e))}render(){return this.thresholds?Ht[this.effectiveVariant](this):u.html``}}Q(L,"styles",[ut,bt]),Q(L,"properties",{size:{type:Number},width:{type:Number},height:{type:Number},variant:{type:String},hand:{type:String},scaleValues:{type:String},scaleColors:{type:String},value:{type:Number},fluidColors:{type:Boolean},label:{type:String},ticks:{type:String},tickLabels:{type:String},thresholds:{type:Object},minorTicks:{type:Number},plain:{type:Boolean},valuePrecision:{type:Number},setDynamicOuterColor:{type:Boolean},options:{type:Object}});class ct extends L{}customElements.define("live-gauge",ct),customElements.define("lit-gauge",class extends L{}),g.GAUGE_VARIANTS=I,g.LitGauge=L,g.LiveGauge=ct,g.getVariantAspect=lt,g.resolveDimensions=ht,Object.defineProperty(g,Symbol.toStringTag,{value:"Module"})});
