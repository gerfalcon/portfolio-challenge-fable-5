import{h as xe,e as at,d as U}from"./shared.DihLoD38.js";const W=-.5,it=[{x:-.012,y:.002},{x:.002,y:-.012},{x:.035,y:-.034},{x:.07,y:-.062},{x:.12,y:-.088},{x:.18,y:-.1},{x:.26,y:-.105},{x:.33,y:-.1},{x:.42,y:-.088},{x:.52,y:-.068},{x:.62,y:-.048},{x:.72,y:-.03},{x:.8,y:-.02},{x:.9,y:-.014},{x:1,y:-.007},{x:1,y:.007},{x:.925,y:.011},{x:.985,y:.02},{x:.9,y:.024},{x:.81,y:.034},{x:.73,y:.05},{x:.64,y:.07},{x:.54,y:.088},{x:.44,y:.1},{x:.34,y:.104},{x:.25,y:.096},{x:.2,y:.084},{x:.155,y:.071},{x:.12,y:.078},{x:.085,y:.08},{x:.045,y:.064},{x:.022,y:.042},{x:.006,y:.02}],Be={x:.985,y:.02},st=.1;function ct(t,o,n){let e=!1;for(let a=0,r=n.length-1;a<n.length;r=a++){const i=n[a],d=n[r];i.y>o!=d.y>o&&t<(d.x-i.x)*(o-i.y)/(d.y-i.y)+i.x&&(e=!e)}return e}function ut(t,o,n,e){const a=e.x-n.x,r=e.y-n.y,i=t-n.x,d=o-n.y,m=a*a+r*r,x=m>0?Math.max(0,Math.min(1,(i*a+d*r)/m)):0,p=n.x+x*a-t,f=n.y+x*r-o;return Math.hypot(p,f)}function lt(t,o,n){let e=1/0;for(let a=0;a<n.length;a++)e=Math.min(e,ut(t,o,n[a],n[(a+1)%n.length]));return ct(t,o,n)?-e:e}function ft(t,o,n,e){let a=1/0,r=1/0,i=-1/0,d=-1/0;for(const T of t)a=Math.min(a,T.x),r=Math.min(r,T.y),i=Math.max(i,T.x),d=Math.max(d,T.y);const m=a-e+W,x=r-e,p=(i-a+2*e)/(o-1),f=(d-r+2*e)/(n-1),s=new Float32Array(o*n);for(let T=0;T<n;T++)for(let A=0;A<o;A++){const w=m+A*p-W,R=x+T*f;s[T*o+A]=lt(w,R,t)}return{nx:o,ny:n,x0:m,y0:x,dx:p,dy:f,data:s}}const dt=[{c:0,kx:3.1,ky:5.3,kz:4.2,om:.9,ph:0,a:1},{c:0,kx:7.9,ky:2.6,kz:6.1,om:1.7,ph:2.1,a:.45},{c:0,kx:4.7,ky:9.1,kz:2.3,om:1.3,ph:4.4,a:.6},{c:1,kx:5.9,ky:3.7,kz:7.3,om:1.1,ph:1.2,a:.85},{c:1,kx:2.7,ky:6.9,kz:3.9,om:.7,ph:3.3,a:.95},{c:1,kx:8.6,ky:4.9,kz:5.7,om:2,ph:5,a:.4},{c:2,kx:4.2,ky:7.7,kz:3.1,om:1.5,ph:.7,a:.8},{c:2,kx:6.5,ky:2.9,kz:8.2,om:1,ph:2.8,a:.5},{c:2,kx:3.3,ky:4.4,kz:6.7,om:.6,ph:5.6,a:.9}],mt=.22,pt=.07,Ne=.035,xt=.85,ht=.12,vt=.35,Tt=.8,he=2.3,O=10,Et=.042,yt=.06,St=2.6,_t=1.6,gt=.02,wt=.12;function Rt(t,o,n,e){const a=Be.x+W,r=Be.y,i=t*st,d=t>0?0:Math.PI,m=_t+.35*n,x=[];for(let p=0;p<=O;p++){const f=p/O*he,s=f/(f+.35),T=m*o-St*f+d;x.push({x:a+f,y:r-gt*f+e*s*Math.sin(T),z:i+t*wt*f*.5+e*s*Math.cos(T+.9)})}return x}function bt(t,o,n){const e=[],a=Et*o;for(const r of[1,-1]){const i=Rt(r,t,o,n),d=-r*a;for(let m=0;m<O;m++){const x=m/O*he;e.push({ax:i[m].x,ay:i[m].y,az:i[m].z,bx:i[m+1].x,by:i[m+1].y,bz:i[m+1].z,gamma:d,core:yt*(1+.6*x/he)})}}return e}const Ke=1.6,At=.07,Ft=5,He=.3,Mt=.85;function Pt(t,o,n,e){const a=[...t,{x:o,y:n,gamma:e,life:Ke}];for(;a.length>Ft;)a.shift();return a}function Dt(t,o,n,e){const a=[];for(const r of t){const i=r.life-o,d=r.x+Mt*n*o;i>0&&d<e&&a.push({x:d,y:r.y,gamma:r.gamma,life:i})}return a}function Ct(t){return t.map(o=>({ax:o.x,ay:o.y,az:-He,bx:o.x,by:o.y,bz:He,gamma:o.gamma*Math.sin(Math.PI*Math.min(Math.max(o.life/Ke,0),1)),core:At}))}const v={x0:-2.1,x1:2.6,halfY:.95,halfZ:.55},kt=.03,Ge=72,Ze=389,V=3.1;function It(t){return t/Ze*V}function Lt(t){const o=.022+.055*Math.pow(Math.min(t/V,1),1.5);return t*o}function zt(t){return .03+.045*Math.min(t/V,1)}function Ut(t){let o=t>>>0;return()=>{o=o+1831565813|0;let n=Math.imul(o^o>>>15,1|o);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function $t(t){return{x:v.x0+t()*(v.x1-v.x0),y:(t()*2-1)*v.halfY,z:(t()*2-1)*v.halfZ,life:2.5+t()*3}}const de=26;function Xe(t){const o=Math.min(Math.max(t,0),1);return o*o*(3-2*o)}function Bt(t){const o=(t%de+de)%de;let n;o<9?n=0:o<12.5?n=Xe((o-9)/3.5):o<17.5?n=1:o<22?n=1-Xe((o-17.5)/4.5):n=0;const e=Ge+(Ze-Ge)*n,a=(6-2*n)*Math.sin(2*Math.PI*o/1.3),r=2.5-6.3*n+.4*Math.sin(2*Math.PI*o/2.6);return{kmh:e+a,norm:n,alphaDeg:r}}function Nt(t,o,n,e){let a=t+Math.min(o,.1),r=Math.floor(a/n);return r>e?{steps:e,accum:0}:(a-=r*n,{steps:r,accum:a})}function We(t,o,n,e){const a=t.value-o,r=t.vel+n*a,i=Math.exp(-n*e);return{value:o+(a+r*e)*i,vel:(t.vel-r*n*e)*i}}const E={x0:-1.15,x1:2.05,yTop:.66,yBot:-.66};function Ht(t,o,n,e,a){const r=n>0?Math.min(Math.max(t/n,0),1):.5,i=e>0?Math.min(Math.max(o/e,0),1):.5,d=a?1-r:r;return{x:E.x0+d*(E.x1-E.x0),y:E.yTop+i*(E.yBot-E.yTop)}}const Oe=.32;function Gt(t,o,n,e){if(o<=0||n<=0)return 0;const r=-(t/n*(E.yTop-E.yBot)/(o/1e3))*.05,i=e?-r:r;return Math.min(Math.max(i,-Oe),Oe)}function Xt(t,o){const n=Math.round(o*10)/10,e=n<0?"−":"+";return{speed:String(Math.round(t)),alpha:`${e}${Math.abs(n).toFixed(1)}°`}}function Wt(t){return t.software?{texW:256,texH:64,dprCap:1,stepDt:1/60,maxSubsteps:1}:t.width>=900?{texW:512,texH:256,dprCap:Math.min(t.devicePixelRatio,2),stepDt:1/120,maxSubsteps:3}:t.width>=480?{texW:256,texH:192,dprCap:Math.min(t.devicePixelRatio,1.75),stepDt:1/90,maxSubsteps:2}:{texW:192,texH:160,dprCap:Math.min(t.devicePixelRatio,1.5),stepDt:1/90,maxSubsteps:2}}function Ot(t){return t.texH<=96?null:{...t,texH:Math.floor(t.texH/2)}}function Vt(t,o){return t===0?o:t*.92+o*.08}function jt(t,o,n=22,e=90){const a=Vt(t.ema,o),r=a>n?t.over+(a>150?12:1):0;return r>=e?{state:{ema:a,over:0},degrade:!0}:{state:{ema:a,over:r},degrade:!1}}function Yt(t){const o=new Float32Array(12);return t.forEach((n,e)=>{const[a,r,i]=xe(n);o[e*3]=a,o[e*3+1]=r,o[e*3+2]=i}),o}function uo(t,o,n){let e=!1;try{const a=document.createElement("canvas").getContext("webgl2"),r=a?.getExtension("WEBGL_debug_renderer_info");a&&r&&(e=/swiftshader|llvmpipe|softpipe|software/i.test(String(a.getParameter(r.UNMASKED_RENDERER_WEBGL)))),a?.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return so(t,o,{...n,quality:Wt({width:t.clientWidth||window.innerWidth,devicePixelRatio:window.devicePixelRatio||1,software:e})})}const D=32,me=26*Math.PI/180,Ve=.055,Kt=.18,Zt=90,qt="stoop-renderer",c=t=>{const o=String(t);return o.includes(".")||o.includes("e")?o:`${o}.0`};function Jt(){let t="";for(const o of dt){const n=o.a/Math.hypot(o.kx,o.ky,o.kz);t+=`  ca = cos(${c(o.kx)} * p.x + ${c(o.ky)} * p.y + ${c(o.kz)} * p.z + ${c(o.om)} * t + ${c(o.ph)}) * ${c(n)};
`,o.c===0?t+=`  dpx_y += ${c(o.ky)} * ca; dpx_z += ${c(o.kz)} * ca;
`:o.c===1?t+=`  dpy_x += ${c(o.kx)} * ca; dpy_z += ${c(o.kz)} * ca;
`:t+=`  dpz_x += ${c(o.kx)} * ca; dpz_y += ${c(o.ky)} * ca;
`}return`
vec3 psiCurl(vec3 p, float t) {
  float dpx_y = 0.0; float dpx_z = 0.0;
  float dpy_x = 0.0; float dpy_z = 0.0;
  float dpz_x = 0.0; float dpz_y = 0.0;
  float ca;
${t}  return vec3(dpz_y - dpy_z, dpx_z - dpz_x, dpy_x - dpx_y);
}`}const qe=`
uniform vec4 uSegA[${D}]; // xyz = a, w = gamma
uniform vec4 uSegB[${D}]; // xyz = b, w = core
uniform int uSegCount;

vec3 segInduced(vec3 p) {
  vec3 v = vec3(0.0);
  for (int i = 0; i < ${D}; i++) {
    if (i >= uSegCount) break;
    vec3 r1 = p - uSegA[i].xyz;
    vec3 r2 = p - uSegB[i].xyz;
    vec3 cr = cross(r1, r2);
    float l1 = length(r1);
    float l2 = length(r2);
    float ls = l1 + l2;
    float core = uSegB[i].w;
    float denom = l1 * l2 * (l1 * l2 + dot(r1, r2)) + core * core * ls * ls;
    if (denom > 1e-9) {
      v += cr * (uSegA[i].w * 0.0795774715 * ls / denom); // 1/(4π)
    }
  }
  return v;
}`;function Je(t){return`
uniform sampler2D uSdf;
const vec4 SDF_RECT = vec4(${c(t.x0)}, ${c(t.y0)}, ${c(t.dx)}, ${c(t.dy)});
const ivec2 SDF_SIZE = ivec2(${t.nx}, ${t.ny});

float sdfSample(vec2 p) {
  vec2 f = (p - SDF_RECT.xy) / SDF_RECT.zw;
  f = clamp(f, vec2(0.0), vec2(SDF_SIZE) - 1.001);
  ivec2 i = ivec2(f);
  vec2 t = f - vec2(i);
  float d00 = texelFetch(uSdf, i, 0).r;
  float d10 = texelFetch(uSdf, i + ivec2(1, 0), 0).r;
  float d01 = texelFetch(uSdf, i + ivec2(0, 1), 0).r;
  float d11 = texelFetch(uSdf, i + ivec2(1, 1), 0).r;
  return mix(mix(d00, d10, t.x), mix(d01, d11, t.x), t.y);
}

// twin of profile.ts halfThickness
float halfThick(vec2 p) {
  float x = clamp(p.x - ${c(W)}, 0.0, 1.0);
  float torso = 0.072 * exp(-pow((x - 0.3) / 0.24, 2.0));
  float head = 0.028 * exp(-pow((x - 0.08) / 0.09, 2.0));
  float wing = p.y > 0.0 ? 0.03 * exp(-pow((x - 0.5) / 0.28, 2.0)) : 0.0;
  return 0.008 + torso + head + wing;
}

float sdBody(vec3 p) {
  return max(sdfSample(p.xy), abs(p.z) - halfThick(p.xy));
}

uniform float uSpeed;
uniform float uTurb;
uniform float uTime;

${qe}
${Jt()}

// twin of flow.ts velocityAt (freestream + Biot-Savart + curl + shield)
vec3 field(vec3 p) {
  vec3 v = vec3(uSpeed, 0.0, 0.0);
  v += segInduced(p);
  if (uTurb > 0.0) {
    vec3 q = vec3(p.x - ${c(Tt)} * uSpeed * uTime, p.y, p.z);
    v += uTurb * psiCurl(q, uTime);
  }
  float d2 = sdfSample(p.xy);
  float t = halfThick(p.xy);
  float dz = abs(p.z) - t;
  float d3 = max(d2, dz);
  bool zFace = dz > d2;
  float shell = zFace ? ${c(pt)} : ${c(mt)};
  if (d3 < shell) {
    vec3 n;
    if (!zFace) {
      vec2 g = vec2(
        sdfSample(p.xy + vec2(SDF_RECT.z, 0.0)) - sdfSample(p.xy - vec2(SDF_RECT.z, 0.0)),
        sdfSample(p.xy + vec2(0.0, SDF_RECT.z)) - sdfSample(p.xy - vec2(0.0, SDF_RECT.z))
      );
      n = vec3(g / max(length(g), 1e-6), 0.0);
    } else {
      n = vec3(0.0, 0.0, p.z >= 0.0 ? 1.0 : -1.0);
    }
    float w = 1.0 - smoothstep(0.0, shell, d3);
    float vmag = length(v);
    v -= n * (dot(v, n) * w);
    if (d3 < ${c(Ne)}) {
      float push = min(${c(xt)}, ${c(ht)} + ${c(vt)} * vmag);
      v += n * (push * (1.0 - max(d3, 0.0) / ${c(Ne)}));
    }
  }
  return v;
}`}const je=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;function Qt(t){return`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uPrev;
uniform float uDt;
uniform int uSubsteps;
uniform uint uFrame;
uniform int uTexW;
out vec4 oState;
${Je(t)}

float hash1(uint n) {
  n = n * 747796405u + 2891336453u;
  n = ((n >> ((n >> 28) + 4u)) ^ n) * 277803737u;
  return float((n >> 22) ^ n) * (1.0 / 4294967296.0);
}

void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 st = texelFetch(uPrev, ij, 0);
  vec3 p = st.xyz;
  float age = st.w;
  uint uid = uint(ij.x + ij.y * uTexW);
  float life = 2.5 + 3.0 * hash1(uid * 747u + 13u);
  for (int k = 0; k < uSubsteps; k++) {
    // twin of sim.ts rk2 + needsRespawn
    vec3 k1 = field(p);
    vec3 k2 = field(p + k1 * (uDt * 0.5));
    p += k2 * uDt;
    age += uDt;
    float bd = sdBody(p);
    if (age > life || p.x > ${c(v.x1)} || abs(p.y) > ${c(v.halfY)} ||
        abs(p.z) > ${c(v.halfZ)} || bd < ${c(kt)}) {
      uint s = uid ^ (uFrame * 2654435761u) ^ uint(k * 97);
      p = vec3(
        ${c(v.x0)} + 0.25 * hash1(s ^ 11u),
        (2.0 * hash1(s ^ 23u) - 1.0) * ${c(v.halfY)},
        (2.0 * hash1(s ^ 37u) - 1.0) * ${c(v.halfZ)}
      );
      age = 0.0;
    }
  }
  oState = vec4(p, age);
}`}const eo=()=>`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uState;
uniform sampler2D uPrevState;
uniform mat4 uViewProj;
uniform vec2 uViewportPx;
uniform float uWidthPx;
uniform float uStretch;
uniform float uFrameDt;
uniform float uSimDt;
uniform float uSpeed;
uniform float uExposure;
uniform int uTexW;
out float vT;
out float vAlpha;
out float vAcross;
${qe}

float hash1(uint n) {
  n = n * 747796405u + 2891336453u;
  n = ((n >> ((n >> 28) + 4u)) ^ n) * 277803737u;
  return float((n >> 22) ^ n) * (1.0 / 4294967296.0);
}

void main() {
  int id = gl_InstanceID;
  ivec2 ij = ivec2(id % uTexW, id / uTexW);
  vec4 s1 = texelFetch(uState, ij, 0);
  vec4 s0 = texelFetch(uPrevState, ij, 0);
  vec3 pos = s1.xyz;
  vec3 prev = s0.xyz;
  float age = s1.w;
  // a respawn this frame leaves a cross-domain jump — collapse the streak
  if (distance(pos, prev) > 0.25) prev = pos;
  vec3 disp0 = pos - prev;
  float dl = length(disp0);
  vec3 dirW = dl > 1e-6 ? disp0 / dl : vec3(1.0, 0.0, 0.0);
  // the classic streamline-diagram band hugging the body (also tightens the
  // streak cap there, so chords can follow the nose/tail curvature)
  vec2 rel = (pos.xy - vec2(-0.03, 0.0)) / vec2(0.68, 0.34);
  float relLen = length(rel);
  // hollow band: peaks just OUTSIDE the surface, silent over the silhouette
  float bodyGlow = smoothstep(0.62, 0.85, relLen) * (1.0 - smoothstep(1.0, 1.75, relLen));
  // long-exposure stretch, hard-capped so strongly deflected particles never
  // smear into laser-straight fans
  float drawLen = min(dl * uStretch, mix(0.14, 0.075, bodyGlow));
  vec3 tail = pos - dirW * drawLen;
  vec4 c1 = uViewProj * vec4(pos, 1.0);
  vec4 c0 = uViewProj * vec4(tail, 1.0);
  vec2 n1 = c1.xy / c1.w;
  vec2 n0 = c0.xy / c0.w;
  vec2 d = n1 - n0;
  vec2 dir = d / max(length(d), 1e-6);
  vec2 nrm = vec2(-dir.y, dir.x);

  float head = (gl_VertexID < 2) ? 1.0 : 0.0;
  float side = (gl_VertexID % 2 == 0) ? 1.0 : -1.0;

  float speedN = clamp(length(pos - prev) / max(uFrameDt, 1e-4) / ${c(V*1.1)}, 0.0, 1.0);
  // three structure signals, each with its own physics:
  //  wakeN    — analytic induction of the vortex filaments/gusts at this point
  //  nearBody — speed-relative deviation inside the streamline-diagram band
  //  devRel   — bulk deviation (turbulent fabric), speed-relative and faint
  float wakeN = clamp(length(segInduced(pos)) / (0.05 + 0.08 * uSpeed), 0.0, 1.0);
  vec3 vel = disp0 / max(uSimDt, 1e-4);
  float devRel = clamp(length(vel - vec3(uSpeed, 0.0, 0.0)) / (0.5 * uSpeed + 0.15), 0.0, 1.0);
  float nearBody = bodyGlow * devRel;
  float focus = 1.0 - clamp(abs(pos.z) / ${c(v.halfZ)}, 0.0, 1.0);
  focus *= focus;

  uint uid = uint(ij.x + ij.y * uTexW);
  float life = 2.5 + 3.0 * hash1(uid * 747u + 13u);
  float fin = smoothstep(0.0, 0.3, age);
  float fout = 1.0 - smoothstep(life - 0.4, life, age);
  float edge = smoothstep(${c(v.x0)}, ${c(v.x0+.35)}, pos.x) *
    (1.0 - smoothstep(${c(v.x1-.35)}, ${c(v.x1)}, pos.x)) *
    (1.0 - smoothstep(0.7, ${c(v.halfY)}, abs(pos.y)));

  vT = clamp(0.07 + 0.52 * wakeN + 0.32 * nearBody + 0.12 * devRel + 0.08 * speedN * focus +
    0.14 * hash1(uid ^ 5u), 0.0, 1.0);
  float shape = 0.085 + 0.12 * devRel * devRel + 0.65 * nearBody + 1.1 * wakeN * wakeN;
  vAlpha = fin * fout * edge * (0.12 + 0.88 * focus) * shape * uExposure;
  vAcross = side;

  float wpx = uWidthPx * (0.45 + 1.15 * focus);
  vec2 base = mix(n0, n1, head);
  vec2 off = nrm * side * (wpx / uViewportPx);
  vec4 c = mix(c0, c1, head);
  gl_Position = vec4((base + off) * c.w, c.z, c.w);
}`,to=`#version 300 es
precision highp float;
uniform vec3 uRamp[4];
uniform float uOpacity;
in float vT;
in float vAlpha;
in float vAcross;
out vec4 oColor;

// twin of tuning.ts rampColor
vec3 rampColor(float t) {
  float c = clamp(t, 0.0, 1.0) * 3.0;
  float i = min(floor(c), 2.0);
  float f = c - i;
  int ii = int(i);
  return mix(uRamp[ii], uRamp[ii + 1], f);
}

void main() {
  float across = 1.0 - vAcross * vAcross;
  float a = vAlpha * across * uOpacity;
  oColor = vec4(rampColor(vT) * a, a);
}`;function oo(t){return`#version 300 es
precision highp float;
precision highp int;
uniform vec3 uCamPos;
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamFwd;
uniform float uTanHalf;
uniform float uAspect;
uniform vec2 uViewportPx;
uniform mat4 uViewProj;
uniform vec3 uBodyColor;
uniform vec3 uRimColor;
out vec4 oColor;
${Je(t)}

void main() {
  vec2 ndc = (gl_FragCoord.xy / uViewportPx) * 2.0 - 1.0;
  vec3 dir = normalize(uCamFwd + uCamRight * (ndc.x * uTanHalf * uAspect) + uCamUp * (ndc.y * uTanHalf));

  // cheap reject: bounding sphere around the body
  vec3 oc = uCamPos - vec3(-0.01, 0.0, 0.0);
  float b = dot(oc, dir);
  float c = dot(oc, oc) - 0.36; // r = 0.6
  float disc = b * b - c;
  gl_FragDepth = 1.0;
  if (disc < 0.0) discard;
  float t = max(-b - sqrt(disc), 0.0);
  float tFar = -b + sqrt(disc);

  vec3 p;
  float d;
  bool hit = false;
  for (int i = 0; i < 56; i++) {
    p = uCamPos + dir * t;
    d = sdBody(p);
    if (d < 0.0016) { hit = true; break; }
    t += max(d * 0.9, 0.002);
    if (t > tFar) break;
  }
  if (!hit) discard;

  float e = 0.004;
  vec3 n = normalize(vec3(
    sdBody(p + vec3(e, 0.0, 0.0)) - sdBody(p - vec3(e, 0.0, 0.0)),
    sdBody(p + vec3(0.0, e, 0.0)) - sdBody(p - vec3(0.0, e, 0.0)),
    sdBody(p + vec3(0.0, 0.0, e)) - sdBody(p - vec3(0.0, 0.0, e))
  ));

  vec3 L = normalize(vec3(-0.35, 0.85, 0.4));
  float diff = max(dot(n, L), 0.0);
  float rim = pow(1.0 - max(dot(n, -dir), 0.0), 2.6);
  float under = max(dot(n, vec3(0.15, -1.0, 0.0)), 0.0);
  vec3 col = uBodyColor * (0.65 + 0.7 * diff) + uRimColor * (rim * 0.85 + under * 0.07);

  vec4 clip = uViewProj * vec4(p, 1.0);
  gl_FragDepth = clamp((clip.z / clip.w) * 0.5 + 0.5, 0.0, 1.0);
  oColor = vec4(col, 1.0);
}`}function no(t,o,n,e){const a=1/Math.tan(t/2),r=new Float32Array(16);return r[0]=a/o,r[5]=a,r[10]=(e+n)/(n-e),r[11]=-1,r[14]=2*e*n/(n-e),r}function ro(t,o){let n=o[0]-t[0],e=o[1]-t[1],a=o[2]-t[2];const r=Math.hypot(n,e,a)||1;n/=r,e/=r,a/=r;let i=-a;const d=0;let m=n;const x=Math.hypot(i,d,m)||1;i/=x,m/=x;const p=d*a-m*e,f=m*n-i*a,s=i*e-d*n;return{fwd:[n,e,a],right:[i,d,m],up:[p,f,s]}}function ao(t,o){const{fwd:n,right:e,up:a}=o,r=new Float32Array(16);return r[0]=e[0],r[4]=e[1],r[8]=e[2],r[1]=a[0],r[5]=a[1],r[9]=a[2],r[2]=-n[0],r[6]=-n[1],r[10]=-n[2],r[12]=-(e[0]*t[0]+e[1]*t[1]+e[2]*t[2]),r[13]=-(a[0]*t[0]+a[1]*t[1]+a[2]*t[2]),r[14]=n[0]*t[0]+n[1]*t[1]+n[2]*t[2],r[15]=1,r}function io(t,o){const n=new Float32Array(16);for(let e=0;e<4;e++)for(let a=0;a<4;a++){let r=0;for(let i=0;i<4;i++)r+=t[i*4+a]*o[e*4+i];n[e*4+a]=r}return n}function Ye(t,o,n){const e=t.createShader(o);if(t.shaderSource(e,n),t.compileShader(e),!t.getShaderParameter(e,t.COMPILE_STATUS)){const a=t.getShaderInfoLog(e);throw t.deleteShader(e),new Error(`stoop shader: ${a}`)}return e}function pe(t,o,n){const e=t.createProgram(),a=Ye(t,t.VERTEX_SHADER,o),r=Ye(t,t.FRAGMENT_SHADER,n);if(t.attachShader(e,a),t.attachShader(e,r),t.linkProgram(e),t.deleteShader(a),t.deleteShader(r),!t.getProgramParameter(e,t.LINK_STATUS)){const i=t.getProgramInfoLog(e);throw t.deleteProgram(e),new Error(`stoop link: ${i}`)}return e}function so(t,o,n){o.dataset.chunk=qt;const e=o.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!e||!e.getExtension("EXT_color_buffer_float"))return null;const a=ft(it,192,120,.26);let r=n.quality;const i=r.texW,d=r.texH;let m=d,x,p,f;try{x=pe(e,je,Qt(a)),p=pe(e,eo(),to),f=pe(e,je,oo(a))}catch(l){return console.warn("[stoop] shader build failed, keeping the static plate",l),null}const s=(l,u)=>e.getUniformLocation(l,u),T=l=>{const u=e.createTexture();return e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,i,d,0,e.RGBA,e.FLOAT,l),u},A=Ut(1),w=new Float32Array(i*d*4);for(let l=0;l<i*d;l++){const u=$t(A);w[l*4]=u.x,w[l*4+1]=u.y,w[l*4+2]=u.z,w[l*4+3]=A()*2.5}const R=[T(w),T(w)],j=R.map(l=>{const u=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,l,0),u});e.bindFramebuffer(e.FRAMEBUFFER,null);let C=0;const $=e.createTexture();e.bindTexture(e.TEXTURE_2D,$),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R32F,a.nx,a.ny,0,e.RED,e.FLOAT,a.data);const ve=e.createVertexArray();e.bindVertexArray(ve);const Qe=Yt(n.palette.ramp),Y=xe(n.palette.body),K=xe(n.palette.rim),Te=n.palette.mode==="dark",k=at(),Z=k.now();let q=Z,Ee=0,ye=0,F=0,J=!1,Q=!1,Se=!1,_e=-1,I=[],ge=0,B={value:0,vel:0},N={value:0,vel:0},ee=0,te=0,we={ema:0,over:0},Re=0,be=r.stepDt;const M=new Float32Array(D*4),P=new Float32Array(D*4);let oe=0,ne=0;const Ae=()=>{const l=t.clientWidth,u=t.clientHeight;if(!l||!u)return;oe=l,ne=u;const S=Math.round(l*r.dprCap),g=Math.round(u*r.dprCap);(o.width!==S||o.height!==g)&&(o.width=S,o.height=g)},Fe=new ResizeObserver(Ae);Fe.observe(t),Ae();let H=!1,re=0,ae=0;const Me=l=>{const u=o.getBoundingClientRect();if(!u.width||!u.height)return;const S=(l.clientX-u.left)/u.width*2-1,g=(l.clientY-u.top)/u.height*2-1;if(ee=U(S*(n.mirrored?-1:1),-1,1)*Ve,te=U(-g,-1,1)*Ve*.7,H){const y=performance.now(),G=l.clientY-re,se=y-ae;if(y-ge>Zt&&Math.abs(G)>2){const X=Gt(G,se,u.height,n.mirrored);if(X!==0){const L=Ht(l.clientX-u.left,l.clientY-u.top,u.width,u.height,n.mirrored);I=Pt(I,L.x,L.y,X),ge=y}}re=l.clientY,ae=y}},Pe=l=>{l.pointerType==="mouse"&&l.button!==0||(H=!0,re=l.clientY,ae=performance.now())},De=()=>{H=!1},Ce=()=>{ee=0,te=0,H=!1};o.addEventListener("pointermove",Me,{passive:!0}),o.addEventListener("pointerdown",Pe,{passive:!0}),window.addEventListener("pointerup",De,{passive:!0}),o.addEventListener("pointerleave",Ce,{passive:!0});const ke=l=>{l.preventDefault(),Q=!0,cancelAnimationFrame(F)};o.addEventListener("webglcontextlost",ke);const ie=()=>{if(J||Q)return;const l=performance.now(),u=(k.now()-Z)/1e3,S=U(u-q,0,.1);q=u,ye++;const g=Bt(u),y=It(g.kmh),G=Lt(y),se=zt(y),X=bt(u,y,se);I=Dt(I,S,y,v.x1);const L=X.concat(Ct(I)),ce=Math.min(L.length,D);for(let h=0;h<ce;h++){const b=L[h];M[h*4]=b.ax,M[h*4+1]=b.ay,M[h*4+2]=b.az,M[h*4+3]=b.gamma,P[h*4]=b.bx,P[h*4+1]=b.by,P[h*4+2]=b.bz,P[h*4+3]=b.core}B=We(B,ee+.014*Math.sin(u*.13),5,S),N=We(N,te+.01*Math.sin(u*.09+2),5,S);const ue=oe>0&&ne>0?oe/ne:2.4,Ie=E.yTop-E.yBot,le=Ie/2/Math.tan(me/2),et=(E.x1-E.x0)/Ie,Le=U((E.x0+E.x1)/2-Math.max(0,et-ue)*.34,.05,.45),tt=[Le,0,0],z=[Le+le*Math.sin(B.value),0+le*Math.sin(N.value),le*Math.cos(B.value)*Math.cos(N.value)],_=ro(z,tt),ze=io(no(me,ue,.5,12),ao(z,_)),{steps:fe,accum:ot}=Nt(Ee,S,r.stepDt,r.maxSubsteps);if(Ee=ot,fe>0){const h=1-C;e.bindFramebuffer(e.FRAMEBUFFER,j[h]),e.viewport(0,0,i,d),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),m<d&&(e.enable(e.SCISSOR_TEST),e.scissor(0,0,i,m)),e.useProgram(x),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,R[C]),e.uniform1i(s(x,"uPrev"),0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,$),e.uniform1i(s(x,"uSdf"),1),e.uniform1f(s(x,"uDt"),r.stepDt),e.uniform1i(s(x,"uSubsteps"),fe),e.uniform1ui(s(x,"uFrame"),ye>>>0),e.uniform1i(s(x,"uTexW"),i),e.uniform4fv(s(x,"uSegA"),M),e.uniform4fv(s(x,"uSegB"),P),e.uniform1i(s(x,"uSegCount"),ce),e.uniform1f(s(x,"uSpeed"),y),e.uniform1f(s(x,"uTurb"),G),e.uniform1f(s(x,"uTime"),u),e.drawArrays(e.TRIANGLES,0,3),e.disable(e.SCISSOR_TEST),C=h,be=fe*r.stepDt}e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o.width,o.height),e.clearColor(0,0,0,0),e.clearDepth(1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.depthMask(!0),e.disable(e.BLEND),e.useProgram(f),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,$),e.uniform1i(s(f,"uSdf"),1),e.uniform3f(s(f,"uCamPos"),z[0],z[1],z[2]),e.uniform3f(s(f,"uCamRight"),_.right[0],_.right[1],_.right[2]),e.uniform3f(s(f,"uCamUp"),_.up[0],_.up[1],_.up[2]),e.uniform3f(s(f,"uCamFwd"),_.fwd[0],_.fwd[1],_.fwd[2]),e.uniform1f(s(f,"uTanHalf"),Math.tan(me/2)),e.uniform1f(s(f,"uAspect"),ue),e.uniform2f(s(f,"uViewportPx"),o.width,o.height),e.uniformMatrix4fv(s(f,"uViewProj"),!1,ze),e.uniform3f(s(f,"uBodyColor"),Y[0],Y[1],Y[2]),e.uniform3f(s(f,"uRimColor"),K[0],K[1],K[2]),e.uniform1i(s(f,"uSegCount"),0),e.uniform1f(s(f,"uSpeed"),y),e.uniform1f(s(f,"uTurb"),0),e.uniform1f(s(f,"uTime"),u),e.drawArrays(e.TRIANGLES,0,3),e.depthMask(!1),e.enable(e.BLEND),Te?e.blendFunc(e.ONE,e.ONE):e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(p),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,R[C]),e.uniform1i(s(p,"uState"),0),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,R[1-C]),e.uniform1i(s(p,"uPrevState"),2),e.uniformMatrix4fv(s(p,"uViewProj"),!1,ze),e.uniform2f(s(p,"uViewportPx"),o.width/2,o.height/2);const Ue=4.5+4*g.norm,nt=Math.min(y*.0167*Ue,.12),rt=U(.032/Math.max(nt,.02),.2,1.4);if(e.uniform1f(s(p,"uWidthPx"),Math.max(1,1.1*r.dprCap)),e.uniform1f(s(p,"uStretch"),Ue),e.uniform1f(s(p,"uFrameDt"),Math.max(S,.001)),e.uniform1f(s(p,"uSimDt"),Math.max(be,.001)),e.uniform1f(s(p,"uSpeed"),y),e.uniform1f(s(p,"uExposure"),rt),e.uniform4fv(s(p,"uSegA"),M),e.uniform4fv(s(p,"uSegB"),P),e.uniform1i(s(p,"uSegCount"),ce),e.uniform1i(s(p,"uTexW"),i),e.uniform3fv(s(p,"uRamp"),Qe),e.uniform1f(s(p,"uOpacity"),Te?.85:1),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,i*m),e.depthMask(!0),Se||(Se=!0,n.onReady()),u-_e>Kt){_e=u;const h=Xt(g.kmh,g.alphaDeg);n.onHud(h.speed,h.alpha)}const $e=jt(we,Re||16,22,90);if(we=$e.state,$e.degrade){const h=Ot({...r,texH:m});h&&(m=h.texH)}Re=performance.now()-l,F=requestAnimationFrame(ie)};return F=requestAnimationFrame(ie),{pause(){k.pause(),cancelAnimationFrame(F)},resume(){J||Q||(k.resume(),cancelAnimationFrame(F),q=(k.now()-Z)/1e3,F=requestAnimationFrame(ie))},destroy(){J=!0,cancelAnimationFrame(F),Fe.disconnect(),o.removeEventListener("pointermove",Me),o.removeEventListener("pointerdown",Pe),window.removeEventListener("pointerup",De),o.removeEventListener("pointerleave",Ce),o.removeEventListener("webglcontextlost",ke),e.deleteProgram(x),e.deleteProgram(p),e.deleteProgram(f),e.deleteTexture(R[0]),e.deleteTexture(R[1]),e.deleteTexture($),e.deleteFramebuffer(j[0]),e.deleteFramebuffer(j[1]),e.deleteVertexArray(ve),e.getExtension("WEBGL_lose_context")?.loseContext()}}}export{uo as boot,so as createStoop};
