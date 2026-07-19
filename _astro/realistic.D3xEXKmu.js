import{W as We,L as Ie,S as Ne,P as Fe,V as O,a as B,b as H,M as V,B as Le,A as me,C as K,c as ke,d as Ge,G as Ue,D as ye,R as je,U as De,e as Oe,f as Be,g as ve,h as He,i as Ve,T as $e}from"./three.module.6a1TPPsh.js";import{c as qe,l as Ke,a as Ye,b as Xe,e as Qe,f as Ze,d as $,T as Y}from"./shared.DihLoD38.js";import{l as Je,L as pe,a as fe}from"./landmask.Celp4W9g.js";import{c as he,b as et}from"./projections.sVaq2Jr2.js";const tt=1600,W=200,I=Math.PI/3,ot=Y/9e4,at=Y/4e5,rt=350,nt=1.015,ge=2.5,it=1,st=1.005,lt=1.06,ct=663357,dt=199191,ut=300*1e3,be=`
  const float PI = 3.14159265359;
  vec2 sphereToEquirect(vec3 p) {
    float lat = asin(clamp(p.y, -1.0, 1.0));
    float lon = atan(p.x, p.z);
    return vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  }
`,we=`
  varying vec3 vObjectNormal;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vObjectNormal = normalize(position);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,mt=`
  uniform sampler2D dayTexture;
  uniform sampler2D nightTexture;
  uniform sampler2D oceanMask;
  uniform vec3 sunDirection;

  varying vec3 vObjectNormal;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  ${be}

  void main() {
    vec2 uv = sphereToEquirect(normalize(vObjectNormal));
    vec3 n = normalize(vWorldNormal);
    vec3 sunDir = normalize(sunDirection);
    float ndl = dot(n, sunDir);
    // The camera always looks at world normal (0,0,1), whose brightness is
    // trivially sunDir.z regardless of how the group is rotated. Recentering
    // the terminator band on that value keeps day and night both on screen
    // together (a great circle through the current view center) without
    // breaking "sunDir is world-fixed" — the band's absolute world position
    // still only moves when sunDir itself is refreshed from real UTC time.
    float pivot = sunDir.z;
    float rel = ndl - pivot;

    float dayMix = smoothstep(-0.4, 0.4, rel);
    vec3 dayColor = pow(texture2D(dayTexture, uv).rgb, vec3(0.82)) * 1.08;
    vec3 nightColor = texture2D(nightTexture, uv).rgb * 1.6 + vec3(0.008, 0.01, 0.02);
    vec3 color = mix(nightColor, dayColor, dayMix);

    float terminatorGlow = (1.0 - smoothstep(0.0, 0.35, abs(rel))) * step(-0.55, rel);
    color += vec3(1.0, 0.5, 0.18) * terminatorGlow * 0.1;

    float ocean = texture2D(oceanMask, uv).r;
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    vec3 halfDir = normalize(sunDir + viewDir);
    float spec = pow(max(dot(n, halfDir), 0.0), 60.0);
    float specVisibility = smoothstep(-0.3, 0.1, rel);
    color += vec3(1.0, 0.97, 0.9) * spec * ocean * specVisibility * 0.85;

    gl_FragColor = vec4(color, 1.0);
  }
`,vt=`
  uniform sampler2D cloudTexture;
  uniform vec3 sunDirection;

  varying vec3 vObjectNormal;
  varying vec3 vWorldNormal;

  ${be}

  void main() {
    vec2 uv = sphereToEquirect(normalize(vObjectNormal));
    vec3 n = normalize(vWorldNormal);
    vec3 sunDir = normalize(sunDirection);
    float rel = dot(n, sunDir) - sunDir.z;
    float lit = smoothstep(-0.4, 0.4, rel);

    vec3 tex = texture2D(cloudTexture, uv).rgb;
    float luminance = dot(tex, vec3(0.299, 0.587, 0.114));
    float alpha = luminance * (0.2 + 0.8 * lit);

    gl_FragColor = vec4(vec3(0.92, 0.94, 0.98) * (0.75 + 0.25 * lit), alpha * 0.9);
  }
`,pt=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,ft=`
  uniform vec3 glowColor;
  uniform vec3 sunDirection;

  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 n = normalize(vWorldNormal);
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    // BackSide renders the shell's far hemisphere, whose normals point AWAY
    // from the camera (dot ~ -1) at screen-center and toward 0 at the
    // silhouette — so the rim term is brightest at 1.0+dot, not 1.0-dot.
    float rim = clamp(1.0 + dot(viewDir, n), 0.0, 1.0);
    float fresnel = pow(rim, 3.2);
    float sunFacing = clamp(dot(n, normalize(sunDirection)) * 0.5 + 0.5, 0.0, 1.0);
    vec3 color = glowColor * (0.55 + 0.45 * sunFacing);
    gl_FragColor = vec4(color, fresnel * 0.75);
  }
`;function xe(m){const r=new K(m),o=new Uint8Array([Math.round(r.r*255),Math.round(r.g*255),Math.round(r.b*255),255]),a=new ye(o,1,1,He,De);return a.needsUpdate=!0,a}function ht(){const m=Je(),r=new Uint8Array(pe*fe);for(let a=0;a<r.length;a++){const l=(m[a>>3]&1<<(a&7))!==0;r[a]=l?0:255}const o=new ye(r,pe,fe,je,De);return o.flipY=!1,o.wrapS=Oe,o.wrapT=Be,o.minFilter=ve,o.magFilter=ve,o.generateMipmaps=!1,o.needsUpdate=!0,o}function gt(){const r=document.createElement("canvas");r.width=128,r.height=128;const o=r.getContext("2d"),a=o.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,0.9)"),a.addColorStop(.55,"rgba(255,255,255,0.32)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);const l=new Ve(r);return l.needsUpdate=!0,l}function q(m,r){return new Promise((o,a)=>{m.load(r,o,void 0,a)})}const St=({mount:m,canvas:r},o)=>{const{markers:a,palette:l,pulsePeriodMs:Se}=o,N="/portfolio-challenge-fable-5".replace(/\/?$/,"/"),z=qe(m,a.map(e=>e.city),{base:l.textMuted,active:l.accentBright,shadow:l.mode==="light"?"rgba(255,255,255,0.95)":"rgba(0,0,0,0.9)"}),c=[],g=Qe(),d=Ze(0,.3,tt),v=new We({canvas:r,alpha:!0,antialias:!0});v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.setClearColor(0,0),v.outputColorSpace=Ie;const X=new Ne,p=new Fe(34,1,.1,10);p.position.set(0,0,4.6),p.lookAt(0,0,0);const E=new O(...he(new Date)),Q=ht();c.push(Q);const Z=xe(ct),J=xe(dt);c.push(Z,J);const ee=new B(it,64,64),P=new H({vertexShader:we,fragmentShader:mt,uniforms:{dayTexture:{value:Z},nightTexture:{value:J},oceanMask:{value:Q},sunDirection:{value:E}}});c.push(ee,P);const Te=new V(ee,P),te=new B(st,48,48),F=new H({vertexShader:we,fragmentShader:vt,uniforms:{cloudTexture:{value:null},sunDirection:{value:E}},transparent:!0,depthWrite:!1});c.push(te,F);const R=new V(te,F);R.visible=!1;const oe=new B(lt,48,48),ae=new H({vertexShader:pt,fragmentShader:ft,uniforms:{glowColor:{value:new K(l.accent)},sunDirection:{value:E}},transparent:!0,blending:me,side:Le,depthWrite:!1});c.push(oe,ae);const Me=new V(oe,ae),re=gt();c.push(re);const h=a.map(e=>{const t=new ke({map:re,color:new K(l.accent),transparent:!0,depthWrite:!1,blending:me});c.push(t);const n=new Ge(t),[i,s,u]=Ke(e.lat,e.lon,nt);return n.position.set(i,s,u),n.scale.setScalar(e.baseSize*ge),n}),w=new Ue;w.add(Te,R,...h),X.add(w,Me);let x=0,y=0;const L=()=>{x=r.offsetWidth,y=r.offsetHeight,!(!x||!y)&&(p.aspect=x/y,p.updateProjectionMatrix(),v.setSize(x,y,!1))};window.addEventListener("resize",L),L();const Ae=()=>{E.set(...he(new Date))},Ce=window.setInterval(Ae,ut);let k=o.initialCity;z.setActive(k);let _=-1,G=!1,D=!1,b=!1,ne=!1,U=!1,ie=!1,S=0,j=0,T=0,M=0;d.onSettle=()=>{_>=0&&o.onArrive(_)};function ze(e){for(let t=0;t<h.length;t++){const n=a[t],i=h[t],u=1+.35*(Math.sin(e/Se*Y+n.phase)*.5+.5),f=t===k;i.scale.setScalar(n.baseSize*ge*u*(f?1.4:1)),i.material.color.set(f?l.accentBright:l.accent)}}function se(){if(b)return;const e=g.now(),t=e-j;j=e;let n=!1;if(!D&&(n=d.tick(e),!n)){const i=Math.exp(-t/rt),s=ot*t+T*t,u=M*t;d.set(d.phi+s,$(d.theta+u,-I,I)),T*=i,M*=i}w.rotation.set(d.theta,d.phi,0),R.rotation.y+=at*t,ze(e),v.render(X,p),z.update(i=>{A.copy(h[i].position).applyMatrix4(w.matrixWorld);const s=A.z;return A.project(p),{x:(A.x*.5+.5)*x,y:(1-(A.y*.5+.5))*y,fade:$((s-.05)/.3,0,1)}}),ie||(ie=!0,o.onReady()),S=requestAnimationFrame(se)}function le(){!ne||b||(cancelAnimationFrame(S),U||(j=g.now(),S=requestAnimationFrame(se)))}async function Ee(){const e=new $e,t=await Promise.allSettled([q(e,`${N}textures/earth-day-2k.jpg`),q(e,`${N}textures/earth-night-2k.jpg`),q(e,`${N}textures/earth-clouds-2k.jpg`)]);if(b){for(const u of t)u.status==="fulfilled"&&u.value.dispose();return}const[n,i,s]=t;n.status==="fulfilled"?(P.uniforms.dayTexture.value=n.value,c.push(n.value)):console.warn("[globe:realistic] day texture failed to load, using fallback color",n.reason),i.status==="fulfilled"?(P.uniforms.nightTexture.value=i.value,c.push(i.value)):console.warn("[globe:realistic] night texture failed to load, using fallback color",i.reason),s.status==="fulfilled"?(F.uniforms.cloudTexture.value=s.value,R.visible=!0,c.push(s.value)):console.warn("[globe:realistic] cloud texture failed to load, hiding cloud layer",s.reason),ne=!0,le()}Ee();const A=new O,C=new O;function ce(e,t){const n=r.offsetWidth,i=r.offsetHeight;if(!n||!i)return-1;let s=-1,u=24;for(let f=0;f<h.length;f++){if(C.copy(h[f].position).applyMatrix4(w.matrixWorld),C.z<.05)continue;C.project(p);const de=(C.x*.5+.5)*n,_e=(1-(C.y*.5+.5))*i,ue=Math.hypot(de-e,_e-t);ue<u&&(u=ue,s=f)}return s}const Pe=Ye(r,{onDragStart(){D=!0,_=-1,T=0,M=0,o.onInteractionStart()},onDragMove(e,t){d.set(d.phi+e/W,$(d.theta+t/W,-I,I))},onDragEnd(e,t){D=!1,T=e/W,M=t/W,G||o.onInteractionEnd()},onHoverStart(){G=!0,o.onInteractionStart()},onHoverEnd(){G=!1,D||o.onInteractionEnd()},onTap(e,t){const n=ce(e,t);n>=0&&o.onCitySelect(n)}}),Re=Xe(r,(e,t)=>ce(e,t)>=0,()=>D);return{goToCity(e){if(!a[e])return;_=e;const[t,n]=et(a[e].lat,a[e].lon);d.easeTo(t,n,g.now()),T=0,M=0},setActive(e){k=e,z.setActive(e)},pause(){U=!0,g.pause(),cancelAnimationFrame(S)},resume(){b||(U=!1,g.resume(),le())},destroy(){b=!0,cancelAnimationFrame(S),window.clearInterval(Ce),window.removeEventListener("resize",L),Pe(),Re(),z.destroy();for(const e of c)e.dispose();v.dispose(),v.forceContextLoss()}}};export{St as createVariant};
