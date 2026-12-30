// Two shaders on top of the standard lit material: facades (windows, shutters, shopfronts, glass) and ground surfaces.
import * as THREE from 'three';
import { rnd } from './geom.js';

const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;

/* aUv: metres along the wall and up it. aB: wall length, building height, style, seed.
   style 0 plastered housing, 1 with wide balcony doors, 2 glass tower, 3 shopfront strip, 4 blind or back wall, +10 raised on columns */
export function facadeMaterial(U) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aUv;attribute vec4 aB;varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=aUv;vB=aB;vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vU;flat varying vec4 vB;varying vec3 vW;varying vec3 vNw;uniform vec3 uSkyLo,uSkyHi;uniform float uNight;
${NOISE}
float bx(vec2 p,vec2 a,vec2 b,vec2 w){vec2 l=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return l.x*l.y;}
vec3 glassC(float k){vec3 V=normalize(vW-cameraPosition),R=reflect(V,normalize(vNw));float f=pow(1.-abs(dot(V,normalize(vNw))),3.);vec3 sky=mix(uSkyLo,uSkyHi,clamp(R.y*1.6+.15,0.,1.));vec3 base=mix(vec3(.10,.13,.16),vec3(.20,.24,.27),k);return mix(base,sky,.16+.6*f+.10*k);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float len=vB.x,H=vB.y,seed=vB.w;float st=vB.z;float pil=st>=10.?1.:0.;st-=pil*10.;vec2 w=max(fwidth(vU),vec2(.004));float far=smoothstep(.10,.55,max(w.x,w.y));
  vec3 wall=diffuseColor.rgb*(.965+.07*vn(vU*vec2(.35,.22)+seed*17.));vec3 c=wall;float FH=3.1;
  if(st<2.5||st>3.5){
    float v=vU.y,fl=floor(v/FH),fv=v-fl*FH;float nb=max(1.,floor(len/(st>1.5&&st<2.5?1.7:3.3))),bw=len/nb,b=floor(vU.x/bw),bu=vU.x-b*bw;float r=h21(vec2(b+seed*91.,fl*7.+seed*13.));float top=step(v,H-.95);
    if(st>1.5&&st<2.5){ /* tower: glass between slab bands */
      float win=bx(vec2(bu,fv),vec2(.06,.42),vec2(bw-.06,FH-.12),w)*top;vec3 g=glassC(r);c=mix(wall*.98,g,win*(1.-.25*far));totalEmissiveRadiance+=vec3(1.,.80,.50)*win*uNight*step(.55,h21(vec2(b*1.7+seed*5.,fl)))*.5;
    } else if(len>2.4){
      float blind=st>3.5?step(.42,r):0.;float isDoor=st>.5&&st<1.5?1.:step(.72,h21(vec2(b,seed*31.)));
      float ww=mix(1.25,2.1,isDoor),y0=mix(.95,.12,isDoor),y1=2.35;ww=min(ww,bw-.7);if(st>3.5){ww=.9;y0=1.1;y1=2.1;}
      vec2 a=vec2((bw-ww)*.5,y0),e=vec2((bw+ww)*.5,y1);float win=bx(vec2(bu,fv),a,e,w)*top*(1.-blind);
      float sh=h21(vec2(b*3.1+seed*7.,fl+seed*3.));float drop=sh>.62?1.:sh>.4?.55:0.;float slat=.86+.14*smoothstep(.25,.5,abs(fract(fv*9.)-.5));
      vec3 g=glassC(r*.7);g=mix(g,vec3(.80,.78,.73)*mix(slat,.93,far),step(y1-(y1-y0)*drop,fv));
      float mull=smoothstep(.03+w.x,.03,abs(bu-bw*.5));g=mix(g,vec3(.90),mull*(1.-far)*(1.-step(y1-(y1-y0)*drop,fv)));
      float fr=bx(vec2(bu,fv),a-.07,e+.07,w)*top*(1.-blind)-win;c=mix(c,wall*1.06,clamp(fr,0.,1.));c=mix(c,g,win);{float on=step(.50,h21(vec2(b*2.3+seed*19.,fl*1.9+seed)));float open_=1.-step(y1-(y1-y0)*drop,fv);totalEmissiveRadiance+=mix(vec3(1.,.72,.40),vec3(.95,.88,.74),r)*win*on*uNight*mix(.16,.62,open_);}
      float sill=bx(vec2(bu,fv),vec2(a.x-.1,a.y-.13),vec2(e.x+.1,a.y-.05),w)*top*(1.-blind)*(1.-isDoor);c=mix(c,wall*.86,sill);
      if(st>.5&&st<1.5){float sl=smoothstep(.10+w.y,.10,fv)*step(1.,fl);c=mix(c,wall*.9,sl*top);}
    }
    if(pil>.5&&v<2.75){ /* the open ground floor of a building on columns */
      float cb=len/max(1.,floor(len/4.2)),cu=mod(vU.x,cb);float colm=1.-smoothstep(.2,.2+w.x*2.,min(cu,cb-cu));vec3 deep=mix(vec3(.30,.29,.27),vec3(.50,.48,.44),smoothstep(0.,2.6,v)*.5+.25*vn(vU*1.3+seed));c=mix(deep,wall*.94,colm);c=mix(c,wall*.9,smoothstep(2.6-w.y,2.6,v));}
    float par=smoothstep(H-.30-w.y,H-.30,v);c=mix(c,wall*1.05,par);
  } else { /* shopfront: glass, a door and a sign band */
    float nb=max(1.,floor(len/3.2)),bw=len/nb,b=floor(vU.x/bw),bu=vU.x-b*bw,v=vU.y;float r=h21(vec2(b+seed*37.,seed));
    float win=bx(vec2(bu,v),vec2(.12,.35),vec2(bw-.12,2.55),w);float door=bx(vec2(bu,v),vec2(bw*.62,.02),vec2(bw*.62+.95,2.55),w)*step(.4,r);
    vec3 warm=mix(vec3(.40,.31,.21),vec3(.86,.70,.46),vn(vec2(bu*1.7+b*9.,v*2.1)));float shelf=smoothstep(.06,.0,abs(fract(v*1.7)-.12))*step(v,2.);float gd=h21(vec2(floor(bu*3.2)+b*11.,floor(v*1.7-.12)+seed));warm*=mix(1.,.72+.5*gd,.55*step(v,2.)*(1.-far));warm=mix(warm,warm*.62,shelf*(1.-far));vec3 g=mix(glassC(.6),warm,.55);
    c=mix(wall*.72,g,max(win,door));float mul=max(smoothstep(.035+w.x,.035,abs(bu-bw*.62)),smoothstep(.03+w.y,.03,abs(v-2.1)));c=mix(c,vec3(.26,.25,.24),mul*win*(1.-far));
    totalEmissiveRadiance+=warm*vec3(1.,.86,.62)*max(win,door)*(.10+1.05*uNight);vec3 sg=.55+.35*cos(6.2831*(r+vec3(0.,.28,.55)));sg=mix(vec3(dot(sg,vec3(.33))),sg,.42)*.72;{float sb=bx(vec2(bu,v),vec2(.12,2.68),vec2(bw-.12,3.22),w);c=mix(c,sg,sb);totalEmissiveRadiance+=sg*sb*uNight*.8;}
  }
  c*=mix(.66,1.,smoothstep(0.,2.3,vU.y));diffuseColor.rgb=c; }`);
  };
  return m;
}

/* aK: 0 asphalt, 1 sidewalk pavers, 2 front yard, 3 grass, 4 bike path, 5 car-free paving, 6 sand, 7 rail bed, 8 paint, 9 water, 10 bare ground */
export function groundMaterial(U) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK;attribute vec2 aS;varying float vK;varying vec2 vS;varying vec3 vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=aK;vS=aS;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vK;varying vec2 vS;varying vec3 vW;uniform vec3 uSkyLo,uSkyHi;uniform float uTime,uNight,uRw;
${NOISE}
float grid(vec2 p,vec2 sz,float t){vec2 q=p/sz,f=abs(fract(q-.5)-.5)*sz,w=max(fwidth(p),vec2(.001));vec2 l=1.-smoothstep(vec2(t),vec2(t)+w*1.2,f);return max(l.x,l.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float k=floor(vK+.5);vec2 q=vW.xz;float wd=max(fwidth(q.x),fwidth(q.y));float near=1.-smoothstep(.03,.14,wd);vec3 c=diffuseColor.rgb;
  if(k<.5){float n=vn(q*.35),g=h21(floor(q*42.));c*=.93+.09*n+.07*(g-.5)*near;float crack=smoothstep(.035,.0,abs(vn(q*.22+7.)-.5))*near;c*=1.-.10*crack;}
  else if(k<1.5){float row=floor(vS.y/.2);vec2 p=vec2(vS.x+mod(row,2.)*.1,vS.y);float j=grid(p,vec2(.2,.2),.006);float t=h21(vec2(floor(p.x/.2),row));c*=1.+(t-.5)*.09*near;c*=1.-.16*j*near;c*=.97+.05*vn(q*.4);}
  else if(k<2.5){c*=.90+.16*vn(q*1.1);c=mix(c,c*vec3(.80,.92,.70),smoothstep(.45,.75,vn(q*.5+3.)));}
  else if(k<3.5){float n=vn(q*.6)*.5+vn(q*3.7)*.5;c*=.84+.28*n;c*=1.+(vn(q*23.)-.5)*.30*near;}
  else if(k<4.5){float g=h21(floor(q*30.));c*=.93+.11*vn(q*.8)+.08*(g-.5)*near;}
  else if(k<5.5){float j=grid(vS,vec2(.6,.3),.006);float t=h21(floor(vS/vec2(.6,.3)));c*=1.+(t-.5)*.08*near;c*=1.-.14*j*near;}
  else if(k<6.5){c*=.95+.08*vn(q*1.6);}
  else if(k<7.5){c*=.90+.18*vn(q*5.);}
  else if(k>8.5&&k<9.5){vec2 n=vec2(vn(q*.5+uTime*.35),vn(q*.7-uTime*.28))-.5;vec3 V=normalize(cameraPosition-vW);float f=pow(1.-clamp(V.y+n.x*.12,0.,1.),4.);c=mix(c,uSkyHi,.25+.5*f);c+=vec3(.12)*smoothstep(.62,.8,vn(q*1.4+n*2.+uTime*.5));}
  /* the pools of light under the lamps, every 32 m on alternating sides, as the lamps stand */
  if(uNight>.01&&k!=3.){float n=floor((vS.x-14.)/32.+.5),dS=vS.x-14.-n*32.,sd=mod(n,2.)<.5?-1.:1.,dU=vS.y-sd*(uRw*.5-1.1);float gl=exp(-(dS*dS*.022+dU*dU*.045));totalEmissiveRadiance+=c*vec3(1.,.74,.42)*gl*uNight*1.05;}
  diffuseColor.rgb=c; }`);
  };
  return m;
}

/** Small things on the street: lamps, headlights, lit bus windows come on with the dark. */
export function nightLights(m, U) {
  m.onBeforeCompile = s => {
    s.uniforms.uNight = U.uNight; s.uniforms.uWin = { value: new THREE.Color('#26313b') }; s.uniforms.uWin2 = { value: new THREE.Color('#232b31') }; s.uniforms.uTail = { value: new THREE.Color('#b03a34') }; s.uniforms.uHead = { value: new THREE.Color('#f3efe2') }; s.uniforms.uLamp = { value: new THREE.Color('#565049') };
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;uniform vec3 uWin,uWin2,uTail,uHead,uLamp;').replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 v=vColor.rgb;float e=.004;if(uNight>.01){if(distance(v,uWin)<e||distance(v,uWin2)<e)totalEmissiveRadiance+=vec3(1.,.84,.58)*.55*uNight;else if(distance(v,uTail)<e)totalEmissiveRadiance+=vec3(.9,.06,.03)*uNight;else if(distance(v,uHead)<e)totalEmissiveRadiance+=vec3(1.,.95,.82)*1.4*uNight;else if(distance(v,uLamp)<e)totalEmissiveRadiance+=vec3(1.,.80,.50)*1.3*uNight;} }`);
  };
  return m;
}

/* the leaf texture, drawn here: three ragged clumps of small leaves, in greys that the vertex colour turns green, and one plain
   white cell for wood. Cell 0 top left, 1 bottom left, 2 bottom right, plain top right */
function leafTex() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.fillRect(256, 0, 256, 256);
  [[128, 128], [128, 384], [384, 384]].forEach(([cx, cy], k) => {
    const R = i => rnd(i, 101 + k);
    for (let i = 0; i < 230; i++) {
      const a = R(i * 5) * 6.283, edge = 0.72 + 0.28 * Math.sin(a * (3 + k) + k) * Math.sin(a * 7 + 2 * k), r = Math.pow(R(i * 5 + 1), 0.62) * 108 * edge;
      const g = Math.round(150 + 105 * Math.min(1, R(i * 5 + 2) * 0.75 + (cy - 128 + 128 - Math.sin(a) * r > 0 ? 0.25 : 0)));
      x.save(); x.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); x.rotate(a + (R(i * 5 + 3) - 0.5) * 2.2); x.fillStyle = `rgb(${g},${g},${g})`;
      x.beginPath(); x.moveTo(-15, 0); x.quadraticCurveTo(0, -9.5, 15, 0); x.quadraticCurveTo(0, 9.5, -15, 0); x.fill(); x.restore();
    }
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/** Foliage: cut out leaf by leaf, lighter toward the top, swaying a little. */
export function leafMaterial(U) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: leafTex(), alphaTest: 0.45, side: THREE.DoubleSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;varying float vD;').replace('#include <project_vertex>', '#include <project_vertex>\nvD=length(mvPosition.xyz);')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;float am=smoothstep(.4,1.,position.y)*.016;transformed.x+=sin(uTime*1.1+ph+position.y*3.)*am;transformed.z+=cos(uTime*.9+ph)*am;
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vD;uniform float uThin;
${NOISE}`)
      /* far away the small mips lose their cut-out: the leaves are made a little fuller there */
      .replace('#include <alphatest_fragment>', 'diffuseColor.a*=1.+max(0.,log2(max(length(fwidth(vMapUv*512.)),1.)))*.3;\n#include <alphatest_fragment>')
      /* both faces of a clump are lit as the crown is, not as the card happens to turn */
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
      .replace('#include <color_fragment>', `#include <color_fragment>
if(uThin>.5&&diffuseColor.g>diffuseColor.r+.001&&vD<2.4&&h21(floor(gl_FragCoord.xy))>smoothstep(.7,2.4,vD))discard;`);
  };
  return m;
}
