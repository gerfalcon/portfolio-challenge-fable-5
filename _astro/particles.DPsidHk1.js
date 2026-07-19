import{b as wt,V as h,j as vt,G as yt,C as nt,c as rt,A as gt,d as it,S as Mt,P as Ct,W as St,k as At,l as z,i as lt}from"./three.module.6a1TPPsh.js";import{h as ut,l as $,a as bt,b as xt,e as Pt,T as zt,d as N,f as Tt}from"./shared.DihLoD38.js";import{y as Rt,w as Et}from"./projections.sVaq2Jr2.js";const J=1600,Lt=2200,It=.03,Ft=18e3,dt=2.8,ft=45,st=Math.tan(ft*Math.PI/180/2),kt=Math.PI*1.5,ct=Math.PI/3,_t=ut("#8aa8c0"),Dt=[1,1,1],Vt=`
  attribute vec3 aScatter;
  attribute float aDelay;
  attribute float aSwirl;
  attribute float aColorMix;
  attribute float aCityIndex;
  attribute float aPhase;
  attribute float aRand;
  attribute float aSize;

  uniform float uProgress;
  uniform float uTime;
  uniform float uPulsePeriod;
  uniform float uActiveCity;
  uniform float uPointSizeScale;
  uniform vec3 uPointer;
  uniform float uRepel;
  uniform vec3 uColorLand;
  uniform vec3 uColorAccent;
  uniform vec3 uColorMarker;
  uniform vec3 uColorHot;

  varying vec3 vColor;
  varying float vAlpha;

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  void main() {
    float pRaw = clamp(uProgress * 1.3 - aDelay * 0.3, 0.0, 1.0);
    float p = easeInOutCubic(pRaw);

    float ang = (1.0 - p) * aSwirl;
    float s = sin(ang);
    float c = cos(ang);
    vec3 scatter = vec3(
      aScatter.x * c + aScatter.z * s,
      aScatter.y,
      -aScatter.x * s + aScatter.z * c
    );

    vec3 pos = mix(scatter, position, p);

    float d = distance(pos, uPointer);
    float bulge = smoothstep(0.28, 0.0, d) * 0.07 * uRepel;
    pos += normalize(pos) * bulge;

    float isMarker = step(0.0, aCityIndex);
    float isActive = isMarker * step(abs(aCityIndex - uActiveCity), 0.5);

    float pulse = sin(uTime / uPulsePeriod * 6.28318530718 + aPhase) * 0.5 + 0.5;
    float shimmer = sin(uTime * 0.0016 + aRand * 6.28318530718) * 0.5 + 0.5;

    vec3 baseColor = mix(uColorLand, uColorAccent, aColorMix);
    vec3 markerColor = mix(uColorMarker, uColorHot, 0.4 + isActive * 0.45);
    vec3 color = mix(baseColor, markerColor, isMarker);
    float brightness = 0.94 + shimmer * 0.14 + isMarker * pulse * mix(0.5, 0.75, isActive);
    vColor = color * brightness;

    float size = aSize * (1.0 + isMarker * pulse * 0.3) * (1.0 + isActive * 0.4);
    vAlpha = clamp(0.65 + shimmer * 0.2 + isMarker * 0.3, 0.0, 1.0);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = size * uPointSizeScale * (${dt} / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`,Ot=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float edge = 1.0 - smoothstep(0.28, 0.5, d);
    gl_FragColor = vec4(vColor, vAlpha * edge);
  }
`;function Bt(e,o){const n=new h(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1),r=n.sub(e.clone().multiplyScalar(n.dot(e)));return r.lengthSq()<1e-6?r.set(1,0,0):r.normalize(),r.multiplyScalar(o)}function Ht(e){const o=Bt(e,Math.random()*.9),n=e.clone().add(o).normalize(),r=1.8+Math.random()*1;return n.multiplyScalar(r)}function Wt(e,o){const n=Math.abs(e.y)<.99?new h(0,1,0):new h(1,0,0),r=new h().crossVectors(e,n).normalize(),c=new h().crossVectors(e,r).normalize(),a=o*Math.sqrt(Math.random()),i=Math.random()*Math.PI*2,w=r.multiplyScalar(a*Math.cos(i)).add(c.multiplyScalar(a*Math.sin(i)));return e.clone().add(w).normalize()}function Gt(e){const{cells:o,weightSum:n}=Et(),r=n>0?e/n:0,c=[];for(const a of o){const i=a.weight*r;let w=Math.floor(i);Math.random()<i-w&&w++;for(let b=0;b<w;b++)c.push([N(a.lat+(Math.random()-.5),-89.9,89.9),a.lon+(Math.random()-.5)])}return c}function qt(e,o){const n="bold 30px 'JetBrains Mono', ui-monospace, monospace",c=document.createElement("canvas"),a=c.getContext("2d");a.font=n;const i=Math.ceil(a.measureText(e).width)+28,w=48;return c.width=i,c.height=w,a.font=n,a.textBaseline="middle",a.textAlign="center",a.shadowColor="rgba(2, 125, 253, 0.9)",a.shadowBlur=10,a.fillStyle=o,a.fillText(e,i/2,w/2),{tex:new lt(c),aspect:i/w}}function Nt(){const o=document.createElement("canvas");o.width=96,o.height=96;const n=o.getContext("2d"),r=n.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.3,"rgba(255,255,255,0.75)"),r.addColorStop(.65,"rgba(255,255,255,0.22)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,96,96),new lt(o)}function jt(e){const o=Gt(Ft),n=e.map(l=>({marker:l,count:Math.round(110+Math.min(l.talks,4)*20),radius:.03+l.baseSize*.55})),r=n.reduce((l,A)=>l+A.count,0),c=o.length+r,a=new Float32Array(c*3),i=new Float32Array(c*3),w=new Float32Array(c),b=new Float32Array(c),R=new Float32Array(c),V=new Float32Array(c),y=new Float32Array(c),O=new Float32Array(c),H=new Float32Array(c);let S=0;const E=(l,A,C)=>{const p=S*3;a[p]=l.x,a[p+1]=l.y,a[p+2]=l.z;const x=Ht(l);i[p]=x.x,i[p+1]=x.y,i[p+2]=x.z,w[S]=Math.random(),b[S]=(Math.random()*2-1)*kt,R[S]=Math.random(),V[S]=A,y[S]=C,O[S]=Math.random(),H[S]=A>=0?4.6+Math.random()*2.2:2.1+Math.random()*1.4,S++};for(const[l,A]of o)E(new h(...$(l,A,1)),-1,0);n.forEach(({marker:l,count:A,radius:C},p)=>{const x=new h(...$(l.lat,l.lon,1));for(let I=0;I<A;I++)E(Wt(x,C),p,l.phase)});const m=new At;return m.setAttribute("position",new z(a,3)),m.setAttribute("aScatter",new z(i,3)),m.setAttribute("aDelay",new z(w,1)),m.setAttribute("aSwirl",new z(b,1)),m.setAttribute("aColorMix",new z(R,1)),m.setAttribute("aCityIndex",new z(V,1)),m.setAttribute("aPhase",new z(y,1)),m.setAttribute("aRand",new z(O,1)),m.setAttribute("aSize",new z(H,1)),m}const $t=({canvas:e},o)=>{const{markers:n,palette:r,pulsePeriodMs:c}=o,a=Pt(),i=Tt(0,.3,J),w=a.now(),b=jt(n),R=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uPulsePeriod:{value:c},uActiveCity:{value:o.initialCity},uPointSizeScale:{value:Math.min(window.devicePixelRatio||1,2)},uPointer:{value:new h},uRepel:{value:0},uColorLand:{value:new h(..._t)},uColorAccent:{value:new h(...r.accentRgb)},uColorMarker:{value:new h(...ut(r.accentBright))},uColorHot:{value:new h(...Dt)}},vertexShader:Vt,fragmentShader:Ot,transparent:!0,depthWrite:!0,depthTest:!0}),V=new vt(b,R);V.frustumCulled=!1;const y=new yt;y.add(V);const O=Nt(),H=new nt(r.accent),S=new nt(r.accentBright),E=n.map(t=>new h(...$(t.lat,t.lon,1))),m=n.map((t,s)=>{const u=new rt({map:O,color:r.accent,transparent:!0,depthWrite:!1,depthTest:!1,blending:gt,opacity:0}),d=new it(u);return d.position.copy(E[s]).multiplyScalar(1.02),d.renderOrder=5,d.visible=!1,y.add(d),d}),l=n.map((t,s)=>{const{tex:u,aspect:d}=qt(t.city.toUpperCase(),r.accentBright),g=new rt({map:u,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0}),f=new it(g);f.position.copy(E[s]).multiplyScalar(1.02).y+=.16;const v=.11;return f.scale.set(v*d,v,1),f.renderOrder=10,f.visible=!1,y.add(f),f}),A=new Mt;A.add(y);const C=new Ct(ft,1,.1,100);C.position.set(0,0,dt),C.lookAt(0,0,0);const p=new St({canvas:e,alpha:!0,antialias:!1});p.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),p.setClearColor(0,0);const x=()=>{const t=e.offsetWidth,s=e.offsetHeight;!t||!s||(p.setSize(t,s,!1),C.aspect=t/s,C.updateProjectionMatrix())};window.addEventListener("resize",x),x();let I=o.initialCity,B=-1,W=!1,F=!1,j=!1,K=!1,k=0,X=0,Q=a.now(),G=null;i.onSettle=()=>{B>=0&&o.onArrive(B)};const Z=t=>t*(It/1e3),tt=t=>{G={x:t.clientX,y:t.clientY}};e.addEventListener("pointermove",tt);const mt=()=>{if(!G)return null;const t=e.getBoundingClientRect();if(!t.width||!t.height)return null;const s=(G.x-t.left)/t.width*2-1,u=-((G.y-t.top)/t.height*2-1),d=new h(s*st*C.aspect,u*st,-1).normalize(),g=C.position,f=2*g.dot(d),v=g.dot(g)-1,P=f*f-4*v;if(P<0)return null;const M=Math.sqrt(P),T=(-f-M)/2,L=T>0?T:(-f+M)/2;if(L<=0)return null;const q=g.clone().addScaledVector(d,L);return y.worldToLocal(q)},_=new h;function et(t,s){const u=e.offsetWidth,d=e.offsetHeight;if(!u||!d)return-1;let g=-1,f=24;for(let v=0;v<E.length;v++){if(_.copy(E[v]).applyMatrix4(y.matrixWorld),_.z<.05)continue;_.project(C);const P=(_.x*.5+.5)*u,M=(1-(_.y*.5+.5))*d,T=Math.hypot(P-t,M-s);T<f&&(f=T,g=v)}return g}let D=0;const U=()=>{if(j)return;const t=a.now(),s=Math.max(0,t-Q);Q=t,F||(B>=0?i.tick(t):Math.abs(k)>5e-5&&(i.set(i.phi+k,i.theta),k*=.95)),y.rotation.y=i.phi+Z(t),y.rotation.x=i.theta,y.updateMatrixWorld(!0);const u=W||F?mt():null,d=u?1:0,g=1-Math.exp(-s/90);X+=(d-X)*g,u&&R.uniforms.uPointer.value.copy(u);const f=N((t-w)/Lt,0,1),v=R.uniforms;v.uProgress.value=f,v.uTime.value=t,v.uActiveCity.value=I,v.uRepel.value=X;const P=N((f-.45)/.55,0,1);for(let M=0;M<m.length;M++){const T=_.copy(m[M].position).applyMatrix4(y.matrixWorld).z>.05,L=M===I,q=Math.sin(t/c*zt+n[M].phase)*.5+.5,Y=m[M];Y.visible=T&&P>0;const ot=Y.material;ot.opacity=(L?.95:.55+q*.2)*P,ot.color.copy(L?S:H),Y.scale.setScalar((.11+n[M].baseSize*1.1)*(L?1.45:1)*(1+.16*q));const at=l[M];at.visible=L&&T&&P>0,at.material.opacity=P}p.render(A,C),K||(K=!0,o.onReady()),D=requestAnimationFrame(U)};D=requestAnimationFrame(U);const pt=bt(e,{onDragStart(){F=!0,k=0,B=-1,o.onInteractionStart()},onDragMove(t,s){i.set(i.phi+t/200,N(i.theta-s/200,-ct,ct))},onDragEnd(t){F=!1,k=t*16.7/200,W||o.onInteractionEnd()},onHoverStart(){W=!0,o.onInteractionStart()},onHoverEnd(){W=!1,F||o.onInteractionEnd()},onTap(t,s){const u=et(t,s);u>=0&&o.onCitySelect(u)}}),ht=xt(e,(t,s)=>et(t,s)>=0,()=>F);return{goToCity(t){const s=n[t];if(!s)return;k=0,B=t;const u=a.now(),d=u+J,g=Rt(s.lat,s.lon)-Z(d);i.easeTo(g,i.theta,u,J)},setActive(t){I=t},pause(){a.pause(),cancelAnimationFrame(D)},resume(){j||(a.resume(),cancelAnimationFrame(D),D=requestAnimationFrame(U))},destroy(){j=!0,cancelAnimationFrame(D),pt(),ht(),e.removeEventListener("pointermove",tt),window.removeEventListener("resize",x),b.dispose(),R.dispose(),O.dispose();for(const t of m)t.material.dispose();for(const t of l){const s=t.material;s.map?.dispose(),s.dispose()}p.dispose(),p.forceContextLoss()}}};export{$t as createVariant};
