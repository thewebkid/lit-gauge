(function(m,b){typeof exports=="object"&&typeof module<"u"?b(exports,require("lit"),require("lit/directives/class-map.js"),require("lit/directives/style-map.js")):typeof define=="function"&&define.amd?define(["exports","lit","lit/directives/class-map.js","lit/directives/style-map.js"],b):(m=typeof globalThis<"u"?globalThis:m||self,b(m["lit-gauge"]={},m.Lit,m.LitDirectives.classMap,m.LitDirectives.styleMap))})(this,function(m,b,F,x){"use strict";var dt=Object.defineProperty;var ut=(m,b,F)=>b in m?dt(m,b,{enumerable:!0,configurable:!0,writable:!0,value:F}):m[b]=F;var P=(m,b,F)=>(ut(m,typeof b!="symbol"?b+"":b,F),F);const Z=b.css`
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
    --band-border-color: transparent;
    --band-border-width: 0px;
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
`,f=i=>w(255,Math.round(Number(i))),y=i=>f(i*255),k=i=>w(1,i/255),w=(i,t)=>Math.max(0,Math.min(i,t)),X=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),J=i=>i<=.0031308?12.92*i:1.055*Math.pow(i,1/2.4)-.055,Q=i=>{i=(i%360+360)%360;const t=1-Math.abs(i/60%2-1);return i<60?[1,t,0]:i<120?[t,1,0]:i<180?[0,1,t]:i<240?[0,t,1]:i<300?[t,0,1]:[1,0,t]},T=(i,t,e)=>{let r=t-i;return r>180?r-=360:r<-180&&(r+=360),(i+r*e+360)%360},S=i=>Math.round(i*1e3)/1e3,M=(i,t)=>[i[0][0]*t[0]+i[0][1]*t[1]+i[0][2]*t[2],i[1][0]*t[0]+i[1][1]*t[1]+i[1][2]*t[2],i[2][0]*t[0]+i[2][1]*t[1]+i[2][2]*t[2]],A=i=>i===void 0?1:(typeof i=="string"&&i.indexOf("%")>0&&(i=Number(i.split("%")[0])/100),i=Number(Number(i).toFixed(3)),isNaN(i)?1:w(1,i)),B={aliceblue:"#F0F8FF",antiquewhite:"#FAEBD7",aqua:"#00FFFF",aquamarine:"#7FFFD4",azure:"#F0FFFF",beige:"#F5F5DC",bisque:"#FFE4C4",black:"#000000",blanchedalmond:"#FFEBCD",blue:"#0000FF",blueviolet:"#8A2BE2",brown:"#A52A2A",burlywood:"#DEB887",cadetblue:"#5F9EA0",chartreuse:"#7FFF00",chocolate:"#D2691E",coral:"#FF7F50",cornflowerblue:"#6495ED",cornsilk:"#FFF8DC",crimson:"#DC143C",cyan:"#00FFFF",darkblue:"#00008B",darkcyan:"#008B8B",darkgoldenrod:"#B8860B",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",darkgreen:"#006400",darkkhaki:"#BDB76B",darkmagenta:"#8B008B",darkolivegreen:"#556B2F",darkorange:"#FF8C00",darkorchid:"#9932CC",darkred:"#8B0000",darksalmon:"#E9967A",darkseagreen:"#8FBC8F",darkslateblue:"#483D8B",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",darkturquoise:"#00CED1",darkviolet:"#9400D3",deeppink:"#FF1493",deepskyblue:"#00BFFF",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1E90FF",firebrick:"#B22222",floralwhite:"#FFFAF0",forestgreen:"#228B22",fuchsia:"#FF00FF",gainsboro:"#DCDCDC",ghostwhite:"#F8F8FF",gold:"#FFD700",goldenrod:"#DAA520",gray:"#808080",grey:"#808080",green:"#008000",greenyellow:"#ADFF2F",honeydew:"#F0FFF0",hotpink:"#FF69B4",indianred:"#CD5C5C",indigo:"#4B0082",ivory:"#FFFFF0",khaki:"#F0E68C",lavender:"#E6E6FA",lavenderblush:"#FFF0F5",lawngreen:"#7CFC00",lemonchiffon:"#FFFACD",lightblue:"#ADD8E6",lightcoral:"#F08080",lightcyan:"#E0FFFF",lightgoldenrodyellow:"#FAFAD2",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",lightgreen:"#90EE90",lightpink:"#FFB6C1",lightsalmon:"#FFA07A",lightseagreen:"#20B2AA",lightskyblue:"#87CEFA",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#B0C4DE",lightyellow:"#FFFFE0",lime:"#00FF00",limegreen:"#32CD32",linen:"#FAF0E6",magenta:"#FF00FF",maroon:"#800000",mediumaquamarine:"#66CDAA",mediumblue:"#0000CD",mediumorchid:"#BA55D3",mediumpurple:"#9370DB",mediumseagreen:"#3CB371",mediumslateblue:"#7B68EE",mediumspringgreen:"#00FA9A",mediumturquoise:"#48D1CC",mediumvioletred:"#C71585",midnightblue:"#191970",mintcream:"#F5FFFA",mistyrose:"#FFE4E1",moccasin:"#FFE4B5",navajowhite:"#FFDEAD",navy:"#000080",oldlace:"#FDF5E6",olive:"#808000",olivedrab:"#6B8E23",orange:"#FFA500",orangered:"#FF4500",orchid:"#DA70D6",palegoldenrod:"#EEE8AA",palegreen:"#98FB98",paleturquoise:"#AFEEEE",palevioletred:"#DB7093",papayawhip:"#FFEFD5",peachpuff:"#FFDAB9",peru:"#CD853F",pink:"#FFC0CB",plum:"#DDA0DD",powderblue:"#B0E0E6",purple:"#800080",rebeccapurple:"#663399",red:"#FF0000",rosybrown:"#BC8F8F",royalblue:"#4169E1",saddlebrown:"#8B4513",salmon:"#FA8072",sandybrown:"#F4A460",seagreen:"#2E8B57",seashell:"#FFF5EE",sienna:"#A0522D",silver:"#C0C0C0",skyblue:"#87CEEB",slateblue:"#6A5ACD",slategray:"#708090",slategrey:"#708090",snow:"#FFFAFA",springgreen:"#00FF7F",steelblue:"#4682B4",tan:"#D2B48C",teal:"#008080",thistle:"#D8BFD8",tomato:"#FF6347",turquoise:"#40E0D0",violet:"#EE82EE",wheat:"#F5DEB3",white:"#FFFFFF",whitesmoke:"#F5F5F5",yellow:"#FFFF00",yellowgreen:"#9ACD32"};class h{constructor(t,e,r,s){return h.isBaseConstructor(t)?(this.r=f(t.r),this.g=f(t.g),this.b=f(t.b),t.a!==void 0&&(this.a=A(t.a)),this):h.parse(t,e,r,s)}static parse(t,e,r,s){if(h.isBaseConstructor(t))return new h(t);if(e!==void 0&&r!==void 0){let n=f(t);return e=f(e),r=f(r),s!==void 0&&(s=A(s)),new h({r:n,g:e,b:r,a:s})}if(Array.isArray(t))return h.fromArray(t);if(typeof t=="string"){let n;if(e!==void 0&&Number(e)<=1&&Number(e)>=0&&(n=Number(e)),t.startsWith("#"))return h.fromHex(t,n);if(B[t.toLowerCase()])return h.fromNamed(t,n);if(t.startsWith("rgb"))return h.fromRgbString(t);if(t==="transparent"){let a,o,l,c;return a=o=l=c=0,new h({r:a,g:o,b:l,a:c})}else return null}else if(typeof t=="object")return t.a!==void 0&&(this.a=A(t.a)),t.h!==void 0?t.l!==void 0&&t.c!==void 0?h.fromOklch(t):t.v!==void 0?h.fromHsv(t):t.l!==void 0?h.fromHsl(t):t.w!==void 0?h.fromHwb(t):null:t.c!==void 0?h.fromCMYK(t):this;return h.fromArray([0,0,0])}static isBaseConstructor(t){return typeof t=="object"&&t.r!==void 0&&t.g!==void 0&&t.b!==void 0}static fromNamed(t,e){return h.fromHex(B[t.toLowerCase()],e)}static fromArray(t){t=t.filter(r=>r!==""&&isFinite(r));const e={r:f(t[0]),g:f(t[1]),b:f(t[2])};return t[3]!==void 0&&(e.a=A(t[3])),new h(e)}static fromHex(t,e){t=t.replace("#",""),(t.length===3||t.length===4)&&(t=t.split("").map(s=>s+s).join(""));let r=t.match(/[A-Za-z0-9]{2}/g).map(s=>parseInt(s,16));return r.length===4?r[3]/=255:e!==void 0&&(r[3]=e),h.fromArray(r)}static fromRgbString(t){if(t.includes(","))return h.fromArray(t.split("(")[1].split(")")[0].split(","));const e=t.replace("/"," ").split("(")[1].replace(")","").split(" ").filter(r=>r!==""&&isFinite(Number(r)));return h.fromArray(e)}static fromHsv({h:t,s:e,v:r}){e=e/100,r=r/100;const s=Math.floor(t/60%6),n=t/60-s,a=r*(1-e),o=r*(1-n*e),l=r*(1-(1-n)*e),d=[[r,l,a],[o,r,a],[a,r,l],[a,o,r],[l,a,r],[r,a,o]][s].map(u=>Math.round(u*256));return new h({r:f(d[0]),g:f(d[1]),b:f(d[2])})}static fromHsl({h:t,s:e,l:r}){e/=100,r/=100;const s=(1-Math.abs(2*r-1))*e,n=s*(1-Math.abs(t/60%2-1)),a=r-s/2;let o=0,l=0,c=0;return 0<=t&&t<60?(o=s,l=n,c=0):60<=t&&t<120?(o=n,l=s,c=0):120<=t&&t<180?(o=0,l=s,c=n):180<=t&&t<240?(o=0,l=n,c=s):240<=t&&t<300?(o=n,l=0,c=s):300<=t&&t<360&&(o=s,l=0,c=n),new h({r:y(a+o),g:y(a+l),b:y(a+c)})}static fromCMYK({c:t,m:e,y:r,k:s,a:n}){s=Number(s)/100;const a=o=>y(1-Math.min(1,Number(o)/100*(1-s)+s));return new h({r:a(t),g:a(e),b:a(r),a:n})}static fromHwb({h:t,w:e,b:r,a:s}){e=Number(e)/100,r=Number(r)/100;let n;if(e+r>=1){const a=e/(e+r);n=[a,a,a]}else{const a=Q(Number(t)),o=1-e-r;n=a.map(l=>l*o+e)}return new h({r:y(n[0]),g:y(n[1]),b:y(n[2]),a:s})}static fromOklch({l:t,c:e,h:r,a:s}){t=w(1,Number(t)),e=Math.max(0,Number(e)),r=Number(r)%360;const n=r*Math.PI/180,a=e*Math.cos(n),o=e*Math.sin(n),l=t+.3963377774*a+.2158037573*o,c=t-.1055613458*a-.0638541728*o,d=t-.0894841775*a-1.291485548*o,u=[l**3,c**3,d**3],g=M([[4.0767416621,-3.3077115913,.2309699292],[-1.2684380046,2.6097574011,-.3413193965],[-.0041960863,-.7034186147,1.707614701]],u).map(R=>f(255*J(Math.max(0,R))));return new h({r:g[0],g:g[1],b:g[2],a:A(s)})}get alpha(){return this.a===void 0?1:this.a}get rgb(){return[this.r,this.g,this.b]}get rgba(){return[this.r,this.g,this.b,this.alpha]}get rgbObj(){let{r:t,g:e,b:r}=this;return{r:t,g:e,b:r,a:this.alpha}}get css(){return this.rgbString}get rgbString(){return this.a===void 0?`rgb(${this.rgb.join(",")})`:`rgba(${this.rgba.join(",")})`}get rgbaString(){return`rgba(${this.rgba.join(",")})`}get hex(){return`#${this.rgb.map(t=>t.toString(16).padStart(2,"0")).join("")}`.toUpperCase()}get hexa(){return this.rgbaHex}get rgbaHex(){let t=this.rgba;return t[3]=y(t[3]),`#${t.map(e=>e.toString(16).padStart(2,"0")).join("")}`.toUpperCase()}get hsv(){const t=k(this.r),e=k(this.g),r=k(this.b),s=Math.min(t,e,r),n=Math.max(t,e,r);let a;const o=n,l=n-s;l===0?a=0:n===t?a=60*((e-r)/l)%360:n===e?a=60*((r-t)/l)+120:n===r?a=60*((t-e)/l)+240:a=0,a<0&&(a+=360);const c=n===0?0:1-s/n;return{h:Math.round(a),s:Math.round(c*100),v:Math.round(o*100),a:this.alpha}}get hsla(){return this.hsl}get hsva(){return this.hsv}get hsl(){const t=k(this.r),e=k(this.g),r=k(this.b),s=Math.max(t,e,r),n=Math.min(t,e,r);let a,o;const l=(s+n)/2;if(s===n)a=o=0;else{const c=s-n;switch(o=l>.5?c/(2-s-n):c/(s+n),s){case t:a=(e-r)/c+(e<r?6:0);break;case e:a=(r-t)/c+2;break;case r:a=(t-e)/c+4;break}a/=6}return{h:Math.round(a*360),s:Math.round(o*100),l:Math.round(l*100),a:this.alpha}}get cmyk(){let t,e,r,s;const n=parseFloat(this.r)/255,a=parseFloat(this.g)/255,o=parseFloat(this.b)/255;s=1-Math.max(n,a,o),s===1?t=e=r=0:(t=(1-n-s)/(1-s),e=(1-a-s)/(1-s),r=(1-o-s)/(1-s)),t=Math.round(100*t),e=Math.round(100*e),r=Math.round(100*r),s=Math.round(100*s);const l={c:t,m:e,y:r,k:s};return this.a!==void 0&&(l.a=this.alpha),l}get cmyka(){return this.cmyk}get hwba(){return this.hwb}get hwb(){const t=k(this.r),e=k(this.g),r=k(this.b),s=Math.max(t,e,r),n=Math.min(t,e,r),a=Math.round(n*100),o=Math.round((1-s)*100);return{h:this.hsl.h,w:a,b:o,a:this.alpha}}get oklch(){const{r:t,g:e,b:r,a:s}=this,a=[t/255,e/255,r/255].map(X),l=M([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]],a).map(Math.cbrt),[c,d,u]=M([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]],l),p=Math.sqrt(d**2+u**2);let g=Math.atan2(u,d)*180/Math.PI;return g<0&&(g+=360),{l:c,c:p,h:g,a:s}}get oklchString(){const{l:t,c:e,h:r}=this.oklch;return`oklch(${S(t)} ${S(e)} ${S(r)})`}get oklchaString(){const{l:t,c:e,h:r,a:s}=this.oklch;return`oklch(${S(t)} ${S(e)} ${S(r)} / ${s})`}get hslString(){const t=this.hsl;return`hsl(${t.h}, ${t.s}%, ${t.l}%)`}get hslaString(){const t=this.hsl;return`hsla(${t.h}, ${t.s}%, ${t.l}%, ${t.a})`}get hsvString(){const{h:t,s:e,v:r}=this.hsv;return`hsv(${t}, ${e}%, ${r}%)`}get cmykString(){const t=this.cmyk;return`cmyk(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%)`}get cmykaString(){const t=this.cmyk;return`cmyka(${t.c}%, ${t.m}%, ${t.y}%, ${t.k}%, ${t.a})`}get hwbString(){const{h:t,w:e,b:r}=this.hwb;return`hwb(${t} ${e}% ${r}%)`}get hwbaString(){const{h:t,w:e,b:r,a:s}=this.hwb;return`hwb(${t} ${e}% ${r}% / ${s})`}get isGrayScale(){return this.r===this.g&&this.g===this.b}toString(t="rgb",e={}){const r=!!e.modern;if(t==="hwb"||t==="hwba"){const{h:s,w:n,b:a}=this.hwb,o=this.alpha,l=this.a!==void 0;return r?l||t==="hwba"?`hwb(${s} ${n}% ${a}% / ${o})`:`hwb(${s} ${n}% ${a}%)`:l||t==="hwba"?`hwb(${s}, ${n}%, ${a}%, ${o})`:`hwb(${s}, ${n}%, ${a}%)`}if(r&&(t==="rgb"||t===void 0))return this.a===void 0?`rgb(${this.r} ${this.g} ${this.b})`:`rgb(${this.r} ${this.g} ${this.b} / ${this.alpha})`;if(r&&(t==="hsl"||t==="hsla")){const s=this.hsl;return this.a===void 0&&t==="hsl"?`hsl(${s.h} ${s.s}% ${s.l}%)`:`hsl(${s.h} ${s.s}% ${s.l}% / ${s.a})`}switch(t){case"rgb":return this.rgbString;case"hex":return this.hex;case"rgbaHex":return this.hexa;case"hsl":return this.hslString;case"hsla":return this.hslaString;case"hsv":return this.hsvString;case"cmyk":return this.cmykString;case"cmyka":return this.cmykaString;case"oklch":return this.oklchString;case"oklcha":return this.oklchaString;default:return this.rgbString}}mix(t,e=.5,r="rgb"){if(r==="oklch"){const o=this.oklch,l=h.parse(t).oklch,c=A(e);return h.fromOklch({l:o.l+(l.l-o.l)*c,c:o.c+(l.c-o.c)*c,h:T(o.h,l.h,c),a:this.alpha+(h.parse(t).alpha-this.alpha)*c})}if(r==="hsl"){const o=this.hsl,l=h.parse(t).hsl,c=A(e);return h.fromHsl({h:T(o.h,l.h,c),s:o.s+(l.s-o.s)*c,l:o.l+(l.l-o.l)*c,a:this.alpha+(h.parse(t).alpha-this.alpha)*c})}const s=this.rgba;s[3]=y(s[3]);const n=h.parse(t).rgba;n[3]=y(n[3]),e=A(e);const a=s.map((o,l)=>{const c=n[l],d=c<o,u=d?o-c:c-o,p=Math.round(u*e);return d?o-p:p+o});return a[3]=k(a[3]),h.fromArray(a)}adjustSatLum(t,e,r){const s=this.hsl;let n=s[t],a=(r?n:100-n)*e;return s[t]=w(100,r?n-a:n+a),s.a=this.a,h.parse(s)}lighten(t,e="hsl"){if(e==="oklch"){const r=this.oklch;return h.fromOklch({l:w(1,r.l+(1-r.l)*t),c:r.c,h:r.h,a:this.alpha})}return this.adjustSatLum("l",t,!1)}darken(t,e="hsl"){if(e==="oklch"){const r=this.oklch;return h.fromOklch({l:w(1,r.l-r.l*t),c:r.c,h:r.h,a:this.alpha})}return this.adjustSatLum("l",t,!0)}saturate(t,e=!1,r="hsl"){if(r==="oklch"){const s=this.oklch,n=e?s.c*(1-Math.abs(t)):s.c*(1+t);return h.fromOklch({l:s.l,c:Math.max(0,n),h:s.h,a:this.alpha})}return t===0?this:(t<0&&(e=!0,t=-t),this.adjustSatLum("s",t,e))}desaturate(t,e="hsl"){if(e==="oklch"){const n=this.oklch;return h.fromOklch({l:n.l,c:Math.max(0,n.c*(1-t)),h:n.h,a:this.alpha})}const{h:r,l:s}=this.hsl;return t>=1?h.fromHsl({h:r,l:s,s:0}):h.fromHsl({h:r,l:s,s:w(100,s*(1-t))})}grayscale(){return this.desaturate(1)}rotate(t){return this.hue(t)}hue(t){const e=this.hsl;return e.h=Math.round(e.h+t)%360,e.a=this.a,h.parse(e)}fadeIn(t,e){let r=this.alpha;const{r:s,g:n,b:a}=this;let o=(1-r)*t;return r=e?r-o:r+o,h.parse({r:s,g:n,b:a,a:r})}fadeOut(t){return this.fadeIn(t,!0)}negate(){let t=this.rgb.map(e=>255-e);return this.a!==void 0&&t.push(this.alpha),h.fromArray(t)}toAlpha(t){return h.parse({...this.rgbObj,a:t})}toHSVSaturation(t){return h.parse({...this.hsv,s:t})}toHSLSaturation(t){return h.parse({...this.hsl,s:t})}toLuminance(t){return h.parse({...this.hsl,l:t})}toHue(t){return h.fromHsl({...this.hsl,h:t%360})}toValue(t){return h.parse({...this.hsv,v:t})}toOklchLightness(t){const e=this.oklch;return e.l=w(1,Number(t)),h.fromOklch(e)}toChroma(t){const e=this.oklch;return e.c=Math.max(0,Number(t)),h.fromOklch(e)}getShades(t=10,e="hsl",r=.95,s=.05){if(t<2)return[this];const n=[],a=(r-s)/(t-1);if(e==="hsl"){const{h:o,s:l}=this.hsl;for(let c=0;c<t;c++){const d=r*100-c*a*100;n.push(h.fromHsl({h:o,s:l,l:d}))}}else{const{h:o,c:l,a:c}=this.oklch;for(let d=0;d<t;d++){const u=r-d*a;n.push(h.fromOklch({l:u,c:l,h:o,a:c}))}}return n}get relativeLuminance(){const t=e=>{const r=e/255;return r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)};return .2126*t(this.r)+.7152*t(this.g)+.0722*t(this.b)}contrast(t){const e=this.relativeLuminance,r=h.parse(t).relativeLuminance,[s,n]=e>=r?[e,r]:[r,e];return(s+.05)/(n+.05)}isReadable(t,{level:e="AA",size:r="normal"}={}){const s=this.contrast(t);return e==="AAA"?r==="large"?s>=4.5:s>=7:r==="large"?s>=3:s>=4.5}equals(t){const e=h.parse(t);return this.r===e.r&&this.g===e.g&&this.b===e.b&&this.alpha===e.alpha}complementary(){return[this,this.hue(180)]}analogous(t=30){return[this.hue(-t),this,this.hue(t)]}triadic(){return[this,this.hue(120),this.hue(240)]}tetradic(t=60){return[this,this.hue(t),this.hue(180),this.hue(180+t)]}static nearestNamed(t){const e=t instanceof h?t:h.parse(t);let r=null,s=1/0;for(const[n,a]of Object.entries(B)){const o=h.fromHex(a),l=(o.r-e.r)**2+(o.g-e.g)**2+(o.b-e.b)**2;l<s&&(s=l,r=n)}return r}nearestNamed(){return h.nearestNamed(this)}}const z=i=>{try{return i!=null&&i.constructor&&i.constructor.name.toLowerCase()}catch{return console.warn({noonemadeyou:i}),"undefinable"}},v=(i,t)=>t===null?i==="null"||i==="nullOrUndef":t===void 0?i==="undefined"||i==="nullOrUndef":typeof t===i&&z(t)===i,j=["boolean","number","string","array","object","date","function","null","undefined","nullOrUndef"],V={boolean:i=>v("boolean",i),bool:i=>v("boolean",i),number:i=>v("number",i),string:i=>v("string",i),array:i=>Array.isArray(i),object:i=>v("object",i),date:i=>z(i)==="date"&&typeof i=="object",function:i=>v("function",i),null:i=>v("null",i),undefined:i=>v("undefined",i),nullOrUndef:i=>v("nullOrUndef",i),primitive:i=>j.slice(0,3).includes(typeof i),custom:i=>!_(i),snum:i=>i!=null&&i!==""&&!isNaN(Number(i))},_=i=>j.find(t=>V[t](i));class O{constructor(t=null,e=null){this.min=t,this.max=e}static create(t,e=null,r=null,s){e=e??Math.min(...t),r=r??Math.max(...t);let n=new O(e,r);return n.val=s,n}get spread(){return this.max-this.min}get valAtPct(){return t=>this.min+this.spread*t}get pctAtVal(){return t=>(t-this.min)/this.spread}get pct(){return(this._val-this.min)/this.spread}get cssPct(){return`${(this.pct*100).toFixed(1)}%`}get val(){return this._val}set val(t){this._val=t}}const tt=(i,t)=>{let e=!1;return i.split(",").length<2?(t("scale","invalid scaleValues attribute string"),null):i.split(",").map((r,s)=>(r=r.trim(),s||(e=r.endsWith("%")),r.endsWith("%")?(s&&!e&&t("scale","Error: mixture of percent and number values found in scaleValues"),r=Number(r.replace("%",""))/100,(r<0||r>100)&&t("scale","Percentage scale values must begin with 0% and end with 100%")):(s&&e&&t("scale","Error: mixture of percent and number values found in scaleValues"),r=Number(r)),isNaN(r)&&t("scale","Error parsing scale values. Enter comma-separated scale from low to high. Append with % for a percent scale"),r))};class I{constructor(t,{fluid:e,reversed:r,dataItem:s}={}){this.fluid=e,this.reversed=r,this.dataItem=s,this.initInputs(t)}static fromScaleAttributes(t,e){let{values:r,colors:s,min:n,max:a,fluid:o}=t,l=!0,c=(u,p)=>{l=!1,e(u,p)};if(r=Array.isArray(r)?r:tt(r,c),!l)return null;const d=O.create(r,n,a);if(s=Array.isArray(s)?s.map(u=>h.parse(u)):s.split(",").map(u=>h.parse(u.trim())),s.length===r.length-1){let u=s.map((p,g)=>({color:p,pos:d.pctAtVal(r[g])}));return new I(u,{fluid:o,dataItem:d})}else c("scale","colors.length should be scaleValues.length - 1.")}initInputs(t){let e=Array.isArray(t[0])?[...t].map(r=>({pos:Number(r[0]),color:h.parse(r[1]),lbl:r[2]})):[...t];try{e=et(e,"pos"),this.reversed&&(e=e.reverse()),this.inputs=e.map((r,s)=>(r.index=s,r))}catch(r){console.warn({inputsSort:r,inputs:e})}}addThreshold(t,e){e||(e=this.getColor(t)),this.initInputs([...this.inputs,{pos:t,color:e,lbl:""}])}removeThreshold(t){let e=[...this.inputs];e.splice(e.findIndex(r=>r.pos===t),1),this.initInputs(e)}get spread(){return this.dataItem.spread}get posFromVal(){return t=>{if(V.nullOrUndef(t))return this.dataItem.pct;let{min:e,max:r}=this.dataItem,s=(t-e)/(r-e);return Math.max(0,Math.min(s,1))}}getColor(t,e){var p;if(e&&(t=this.posFromVal(t)),isNaN(t))return"#ccc";let r=this.stops.findIndex(g=>g.pos>=t);if(t<=0||!r)return this.colors[0];if(r===-1)return this.colors[this.colors.length-1];let s=Math.max(0,r-1);if(!this.fluid)return(p=this.stops[s])==null?void 0:p.color;let{stops:n,positions:a}=this,o=n[r].color,l=n[s].color,c=n[r].pos,d=n[s].pos,u=(t-c)/(d-c);return isNaN(u)&&console.warn({p1:c,p2:d,pos:t,positions:a,i1:r,i2:s}),h.parse(o).mix(l,u)}get valFromPos(){return t=>{var e;return(e=this.dataItem)!=null&&e.valAtPct?this.dataItem.valAtPct(t):t*100}}get ranges(){let t=[...this.positions],e=[...this.inputs];return t.map((s,n)=>{let a=s,o=t[n+1]??1,l=e[n].color;return{posFrom:1-o,posTo:1-a,color:l,lbl:e[n].lbl,from:o,to:a,limit:t[n-1]??0,size:o-a}})}get ticks(){return[...this.positions.map(t=>this.valFromPos(t)),this.dataItem.max]}get positions(){return this.inputs.map(t=>t.pos)}get colors(){return this.inputs.map(t=>t.color)}get stops(){let{inputs:t,fluid:e}=this;if(t=[...t,{pos:1,color:t[t.length-1].color}],e){t.length-1;const r=s=>{var l;let n=t[s].pos;if(n===1)return n;let o=(((l=t[s+1])==null?void 0:l.pos)??1)-n;return n+o/2};return this.inputs.map((s,n)=>({color:s.color,pos:r(n)}))}return this.inputs.flatMap(({color:r,pos:s},n)=>{var a;return[{color:r,pos:s},{color:r,pos:((a=this.inputs[n+1])==null?void 0:a.pos)??1}]})}get scaledStops(){return(t,e,r=1,s=0)=>{let n=this.dataItem.min-t,a=e-this.dataItem.max,o=this.spread+a+n,l=this.stops.map(g=>this.valFromPos(g.pos));l[0]=t,this.fluid&&l.push(this.dataItem.max);let c=l.map(g=>g-t),d=[...this.stops];if(this.fluid){let g={color:d[d.length-1].color,pos:1};d.push(g)}let u=c.map(g=>s+g/o*r);return d.map((g,R)=>`${g.color} ${(u[R]*100).toFixed(1)}%`)}}get stopCss(){return this.stops.map(({color:t,pos:e})=>`${t} ${(e*100).toFixed(1)}%`).join(", ")}}const et=(i,t)=>i.sort((e,r)=>{let s=t===void 0?e:e[t],n=t===void 0?r:r[t];if(!isNaN(s)&&!isNaN(n))return s-n;if(typeof s=="string"&&typeof n=="string")return s<n?-1:s>n?1:0}),$=i=>`${i}px`,rt=(i,t)=>(t&&(i=i>0?0-i:Math.abs(i)),`${t?"scale(-1, 1)":""} translateX(-100%) translateY(-50%) rotate(${i}deg)`),st=i=>{const{width:t}=i.dimensions,e={height:$(t),width:$(t),padding:$((t/40).toFixed(1))};return i.setDynamicOuterColor&&i.hasValue&&(e["--outer-color"]=i.valueColor),e},C=(i,t,e)=>({flip:!t||e&&t===i.ticks.length-1,tick:!0,maj:e,minor:!e}),U=(i,t,e)=>({fontSize:i.tickSize,transform:rt(t.d,!(e===0||e===i.ticks.length-1))}),it=i=>{const{valueColor:t,plain:e}=i;return{boxShadow:e?"none":`inset 0 -4px 8px ${t}`,outline:e?`2px solid ${t}`:"none",paddingBottom:$(3),borderRadius:e?".41em":".5em",fontSize:i.tickSize}},nt=i=>({background:`conic-gradient(from 181deg, rgba(1,1,1,0) 12%, ${i.thresholds.scaledStops(i.min,i.max,.75,.125).join(", ")}, rgba(1,1,1,0) 88%)`}),at=i=>{if(!i.hasValue)return b.nothing;const t={hand:!0,needle:i.effectiveHand==="needle"},e={transform:`rotate(${i.val2Deg(i.numericValue)}deg)`};return b.html`<div class=${F.classMap(t)} style=${x.styleMap(e)}></div>`},ot=i=>{const{ticks:t,minor:e,tickAt:r,label:s,tickSize:n,plain:a}=i;return b.html`
      <div class=${F.classMap({"outer-gauge":!0,"no-lighting":a})} style=${x.styleMap(st(i))}>
        <div class="gauge-wrap">
          ${t==null?void 0:t.map((o,l)=>b.html`
            <div class="${F.classMap(C(i,l,!0))}" style="${x.styleMap(U(i,o,l))}" v="${r(l)}"></div>`)}
          ${e==null?void 0:e.map((o,l)=>b.html`
            <div class="${F.classMap(C(i,l,!1))}" style="${x.styleMap(U(i,o,l))}" v=""></div>`)}


          ${at(i)}
          <div class="dial">
            <div class="color-band" style="${x.styleMap(nt(i))}"></div>
            <div class="dial-border"></div>
            <div class="${F.classMap({lbl:!0,plain:!s})}">
              <span style="${x.styleMap(it(i))}">
                <strong style="${x.styleMap({fontSize:n})}">
                  ${i.displayValue}
                </strong><br>${s}

              </span>
        </div>
      </div>
    </div>
  </div>
    `},H="round",lt=300,ht=Object.freeze(["diamond","needle"]),D=({aspectRatio:i,defaultHand:t="diamond",angleRange:e})=>{const[r,s]=e;return Object.freeze({aspectRatio:i,defaultHand:t,angleRange:Object.freeze(e),sweepDeg:Math.abs(s-r),val2Deg:n=>r+(s-r)*Math.min(1,Math.max(0,n))})},N=Object.freeze({round:D({aspectRatio:1,angleRange:[134,-136]}),semi:D({aspectRatio:1.8,angleRange:[-90,90]}),arc:D({aspectRatio:1.65,defaultHand:"needle",angleRange:[-22.5,22.5]}),bar:D({aspectRatio:3.5,angleRange:[0,0]}),corner:D({aspectRatio:1,angleRange:[-90,0]})}),q={round:ot},G=i=>Object.prototype.hasOwnProperty.call(N,i)?i:H,W=i=>N[G(i)].aspectRatio,L=i=>Number.isFinite(Number(i))&&Number(i)>0,K=({variant:i,size:t,width:e,height:r}={})=>{const s=W(i);if(L(e))return{width:Number(e),height:Number(e)/s};if(L(r))return{width:Number(r)*s,height:Number(r)};const n=L(t)?Number(t):lt;return{width:n,height:n/s}},ct="--";class E extends b.LitElement{constructor(){super(),this.size=300,this.variant=H,this.hand="",this.scaleValues="0,10,20,70,80,90,100",this.scaleColors="#666, #888, green, yellow, orange, red",this.value=0,this.valuePrecision=0,this.ticks="10",this.minorTicks=5,this.errors=[],this.hasErrors=!1}errorHandler(t,e){console.error({[t+"Error"]:e}),this.errors.push({[t+"Error"]:e}),this.hasErrors=!0}initThresholds(){let{scaleValues:t,scaleColors:e,fluidColors:r}=this;const s={values:t,colors:e,fluid:r},n=(a,o)=>this.errorHandler(a,o);this.thresholds=I.fromScaleAttributes(s,n),this.errors.length||(this.ticks=this.tickAttr)}willUpdate(t){if(t.has("options")&&this.options){for(const[s,n]of Object.entries(this.options))s!=="options"&&(this[s]=n);this.errors=[],this.hasErrors=!1,this.initThresholds()}else this.thresholds&&(t.has("fluidColors")&&(this.thresholds.fluid=this.fluidColors),["scaleColors","scaleValues","minorTicks"].some(n=>t.has(n))?this.initThresholds():t.has("variant")&&(this.ticks=this.tickAttr));const{width:e,height:r}=this.dimensions;this.style.setProperty("--_lg-width",$(e)),this.style.setProperty("--_lg-height",$(r)),super.willUpdate(t)}styleCenterCap(){var n;const t=(n=this.shadowRoot)==null?void 0:n.querySelector("div.dial");if(!t||t===this._styledDial)return;const e=getComputedStyle(this),r=e.getPropertyValue("--pivot-color").trim();if(r){t.style.setProperty("--center-color",r),t.style.setProperty("--center-gradient","none"),t.style.setProperty("--center-shadow",r),this._styledDial=t;return}const s=h.parse(e.getPropertyValue("--hand-color").trim()||"#ddd");if(s!=null&&s.hsl){if(s.hsl.l<40){t.style.setProperty("--center-color",s.darken(.2));let{r:a,g:o,b:l}=s.lighten(.35),c=`radial-gradient(ellipse at center,
      rgba(${a}, ${o}, ${l}, 1) 0%,
      rgba(${a}, ${o}, ${l}, .8) 22%,
      rgba(0,0,0, .5) 22%,
      rgba(${a}, ${o}, ${l}, .4) 27%,
      rgba(0,0,0, .2) 100%
    )${this.plain?"":",conic-gradient(from 180deg at 50.0% 50.0%,rgba(0,0,0,0) 98.00deg,rgba(255,255,255,0.3) 103.00deg, rgba(255,255,255,0.5) 180.00deg,      rgba(255,255,255,0.3) 257.00deg,      rgba(0,0,0,0) 265.00deg    )"}`;t.style.setProperty("--center-gradient",c)}else t.style.setProperty("--center-color",s.lighten(.2));t.style.setProperty("--center-shadow",s.lighten(.2)),this._styledDial=t}}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","meter")}firstUpdated(){this.initThresholds()}updated(t){var a;if((a=super.updated)==null||a.call(this,t),!this.thresholds)return;this.styleCenterCap(),this.setAttribute("aria-valuemin",String(this.min)),this.setAttribute("aria-valuemax",String(this.max));const{hasValue:e,displayValue:r,label:s}=this;this.setAttribute("aria-valuenow",String(e?this.numericValue:this.min));let n;e?n=s?`${r} ${s}`:r:n=s?`No value for ${s}`:"No value",this.setAttribute("aria-valuetext",n),this.label&&this.setAttribute("aria-label",this.label)}get ticks(){return this._ticks}set ticks(t){if(this.tickAttr=t,!this.thresholds)return;let e;if(!t||t==="thresholds")e=this.thresholds.ticks,t="thresholds";else if(V.snum(t)||!t.includes(",")){e=[];let s=Number(t),n=this.spread/s;for(let a=this.min;a<this.max;a+=n){let o=Number(a.toFixed(this.valuePrecision));e.push(o)}e.push(this.max),e=Array.from(new Set(e))}else e=t.split(",").map(s=>Number(s)).filter(s=>isFinite(s));let r=[];if(t!=="thresholds"&&isFinite(this.minorTicks)){let s=this.minorTicks;e.slice(0,e.length-1).forEach((n,a)=>{let o=e[a+1],c=(o-n)/s;for(let d=n+c;d<o;d+=c)r.push({v:d,d:this.val2Deg(d)})})}this._minor=r,this._ticks=e.map(s=>({d:this.val2Deg(s),v:s}))}get minor(){return this._minor??[]}get min(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.min}get max(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.max}get effectiveVariant(){const t=G(this.variant);return q[t]?t:H}get effectiveHand(){return ht.includes(this.hand)?this.hand:N[this.effectiveVariant].defaultHand}get dimensions(){const{effectiveVariant:t,size:e,width:r,height:s}=this;return K({variant:t,size:e,width:r,height:s})}get tickSize(){return $((9+this.dimensions.width/33).toFixed(1))}get numericValue(){const{value:t}=this;if(t==null||t==="")return NaN;const e=Number(t);return Number.isFinite(e)?e:NaN}get hasValue(){return!Number.isNaN(this.numericValue)}get displayValue(){return this.hasValue?Number(this.numericValue.toFixed(this.valuePrecision)).toLocaleString("en-US"):ct}get val2Deg(){return t=>N[this.effectiveVariant].val2Deg((t-this.min)/this.spread)}get spread(){var t;return(t=this.thresholds)==null?void 0:t.dataItem.spread}get tickAt(){return t=>{if(this.tickLabels)return this.tickLabels.split(",")[t];let e=this.ticks[t];return(Math.round(e.v*10)/10).toLocaleString()}}get valueColor(){const{thresholds:t,numericValue:e}=this;return t.getColor(t.dataItem.pctAtVal(e))}render(){return this.thresholds?q[this.effectiveVariant](this):b.html``}}P(E,"styles",Z),P(E,"properties",{size:{type:Number},width:{type:Number},height:{type:Number},variant:{type:String},hand:{type:String},scaleValues:{type:String},scaleColors:{type:String},value:{type:Number},fluidColors:{type:Boolean},label:{type:String},ticks:{type:String},tickLabels:{type:String},thresholds:{type:Object},minorTicks:{type:Number},plain:{type:Boolean},valuePrecision:{type:Number},setDynamicOuterColor:{type:Boolean},options:{type:Object}});class Y extends E{}customElements.define("live-gauge",Y),customElements.define("lit-gauge",class extends E{}),m.GAUGE_VARIANTS=N,m.LitGauge=E,m.LiveGauge=Y,m.getVariantAspect=W,m.resolveDimensions=K,Object.defineProperty(m,Symbol.toStringTag,{value:"Module"})});
