"use client";

import { BloomEffect, EffectComposer, EffectPass, RenderPass, SMAAEffect, SMAAPreset } from 'postprocessing';
import { FC, useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────── */
/*  Types                                                       */
/* ─────────────────────────────────────────────────────────── */
interface Distortion {
  uniforms: Record<string, { value: unknown }>;
  getDistortion: string;
  getJS?: (progress: number, time: number) => THREE.Vector3;
}
interface Colors {
  roadColor: number; islandColor: number; background: number;
  shoulderLines: number; brokenLines: number;
  leftCars: number[]; rightCars: number[]; sticks: number;
}
export interface HyperspeedOptions {
  onSpeedUp?: (ev: MouseEvent | TouchEvent) => void;
  onSlowDown?: (ev: MouseEvent | TouchEvent) => void;
  distortion?: string | Distortion;
  length: number; roadWidth: number; islandWidth: number; lanesPerRoad: number;
  fov: number; fovSpeedUp: number; speedUp: number; carLightsFade: number;
  totalSideLightSticks: number; lightPairsPerRoadWay: number;
  shoulderLinesWidthPercentage: number; brokenLinesWidthPercentage: number;
  brokenLinesLengthPercentage: number;
  lightStickWidth: [number,number]; lightStickHeight: [number,number];
  movingAwaySpeed: [number,number]; movingCloserSpeed: [number,number];
  carLightsLength: [number,number]; carLightsRadius: [number,number];
  carWidthPercentage: [number,number]; carShiftX: [number,number];
  carFloorSeparation: [number,number]; colors: Colors;
}
export interface HyperspeedProps {
  effectOptions?: Partial<HyperspeedOptions>;
}

/* ─────────────────────────────────────────────────────────── */
/*  Helpers                                                     */
/* ─────────────────────────────────────────────────────────── */
function nsin(v: number) { return Math.sin(v) * 0.5 + 0.5; }
function rand(b: number | [number,number]): number {
  return Array.isArray(b) ? Math.random()*(b[1]-b[0])+b[0] : Math.random()*b;
}
function pick<T>(a: T|T[]): T {
  return Array.isArray(a) ? a[Math.floor(Math.random()*a.length)] : a;
}
function lerp(cur: number, tgt: number, spd=0.1, lim=0.001): number {
  const d=(tgt-cur)*spd; return Math.abs(d)<lim ? tgt-cur : d;
}

/* ─────────────────────────────────────────────────────────── */
/*  Distortion presets                                          */
/* ─────────────────────────────────────────────────────────── */
const turbU = { uFreq:{value:new THREE.Vector4(4,8,8,1)}, uAmp:{value:new THREE.Vector4(25,5,10,10)} };
const mountU= { uFreq:{value:new THREE.Vector3(3,6,10)}, uAmp:{value:new THREE.Vector3(30,30,20)} };
const xyU   = { uFreq:{value:new THREE.Vector2(5,2)}, uAmp:{value:new THREE.Vector2(25,15)} };
const longU = { uFreq:{value:new THREE.Vector2(2,3)}, uAmp:{value:new THREE.Vector2(35,10)} };
const deepU = { uFreq:{value:new THREE.Vector2(4,8)}, uAmp:{value:new THREE.Vector2(10,20)}, uPowY:{value:new THREE.Vector2(20,2)} };

const DISTORTIONS: Record<string,Distortion> = {
  turbulentDistortion:{uniforms:turbU,
    getDistortion:`uniform vec4 uFreq;\nuniform vec4 uAmp;\nfloat nsin(float v){return sin(v)*.5+.5;}\n#define PI 3.14159265358979\nfloat gX(float p){return cos(PI*p*uFreq.r+uTime)*uAmp.r+pow(cos(PI*p*uFreq.g+uTime*(uFreq.g/uFreq.r)),2.)*uAmp.g;}\nfloat gY(float p){return-nsin(PI*p*uFreq.b+uTime)*uAmp.b-pow(nsin(PI*p*uFreq.a+uTime/(uFreq.b/uFreq.a)),5.)*uAmp.a;}\nvec3 getDistortion(float p){return vec3(gX(p)-gX(.0125),gY(p)-gY(.0125),0.);}`,
    getJS:(p,t)=>{const f=turbU.uFreq.value,a=turbU.uAmp.value;const gX=(x:number)=>Math.cos(Math.PI*x*f.x+t)*a.x+Math.pow(Math.cos(Math.PI*x*f.y+t*(f.y/f.x)),2)*a.y;const gY=(x:number)=>-nsin(Math.PI*x*f.z+t)*a.z-Math.pow(nsin(Math.PI*x*f.w+t/(f.z/f.w)),5)*a.w;return new THREE.Vector3(gX(p)-gX(p+.007),gY(p)-gY(p+.007),0).multiply(new THREE.Vector3(-2,-5,0)).add(new THREE.Vector3(0,0,-10));}},
  mountainDistortion:{uniforms:mountU,
    getDistortion:`uniform vec3 uAmp;\nuniform vec3 uFreq;\n#define PI 3.14159265358979\nfloat nsin(float v){return sin(v)*.5+.5;}\nvec3 getDistortion(float p){float fix=.02;return vec3(cos(p*PI*uFreq.x+uTime)*uAmp.x-cos(fix*PI*uFreq.x+uTime)*uAmp.x,nsin(p*PI*uFreq.y+uTime)*uAmp.y-nsin(fix*PI*uFreq.y+uTime)*uAmp.y,nsin(p*PI*uFreq.z+uTime)*uAmp.z-nsin(fix*PI*uFreq.z+uTime)*uAmp.z);}`,
    getJS:(p,t)=>{const f=mountU.uFreq.value,a=mountU.uAmp.value,fix=.02;return new THREE.Vector3(Math.cos(p*Math.PI*f.x+t)*a.x-Math.cos(fix*Math.PI*f.x+t)*a.x,nsin(p*Math.PI*f.y+t)*a.y-nsin(fix*Math.PI*f.y+t)*a.y,nsin(p*Math.PI*f.z+t)*a.z-nsin(fix*Math.PI*f.z+t)*a.z).multiply(new THREE.Vector3(2,2,2)).add(new THREE.Vector3(0,0,-5));}},
  xyDistortion:{uniforms:xyU,
    getDistortion:`uniform vec2 uFreq;\nuniform vec2 uAmp;\n#define PI 3.14159265358979\nvec3 getDistortion(float p){float fix=.02;return vec3(cos(p*PI*uFreq.x+uTime)*uAmp.x-cos(fix*PI*uFreq.x+uTime)*uAmp.x,sin(p*PI*uFreq.y+PI/2.+uTime)*uAmp.y-sin(fix*PI*uFreq.y+PI/2.+uTime)*uAmp.y,0.);}`,
    getJS:(p,t)=>{const f=xyU.uFreq.value,a=xyU.uAmp.value,fix=.02;return new THREE.Vector3(Math.cos(p*Math.PI*f.x+t)*a.x-Math.cos(fix*Math.PI*f.x+t)*a.x,Math.sin(p*Math.PI*f.y+t+Math.PI/2)*a.y-Math.sin(fix*Math.PI*f.y+t+Math.PI/2)*a.y,0).multiply(new THREE.Vector3(2,.4,1)).add(new THREE.Vector3(0,0,-3));}},
  LongRaceDistortion:{uniforms:longU,
    getDistortion:`uniform vec2 uFreq;\nuniform vec2 uAmp;\n#define PI 3.14159265358979\nvec3 getDistortion(float p){float cam=.0125;return vec3(sin(p*PI*uFreq.x+uTime)*uAmp.x-sin(cam*PI*uFreq.x+uTime)*uAmp.x,sin(p*PI*uFreq.y+uTime)*uAmp.y-sin(cam*PI*uFreq.y+uTime)*uAmp.y,0.);}`,
    getJS:(p,t)=>{const f=longU.uFreq.value,a=longU.uAmp.value,cam=.0125;return new THREE.Vector3(Math.sin(p*Math.PI*f.x+t)*a.x-Math.sin(cam*Math.PI*f.x+t)*a.x,Math.sin(p*Math.PI*f.y+t)*a.y-Math.sin(cam*Math.PI*f.y+t)*a.y,0).multiply(new THREE.Vector3(1,1,0)).add(new THREE.Vector3(0,0,-5));}},
  deepDistortion:{uniforms:deepU,
    getDistortion:`uniform vec2 uFreq;\nuniform vec2 uAmp;\nuniform vec2 uPowY;\nfloat nsin(float v){return sin(v)*.5+.5;}\n#define PI 3.14159265358979\nvec3 getDistortion(float p){return vec3(sin(p*PI*uFreq.x+uTime)*uAmp.x-(sin((.02)*PI*uFreq.x+uTime)*uAmp.x),pow(abs(p*uPowY.x),uPowY.y)+sin(p*PI*uFreq.y+uTime)*uAmp.y-(pow(abs((.02)*uPowY.x),uPowY.y)+sin((.02)*PI*uFreq.y+uTime)*uAmp.y),0.);}`,
    getJS:(p,t)=>{const f=deepU.uFreq.value,a=deepU.uAmp.value,py=deepU.uPowY.value;const gX=(x:number)=>Math.sin(x*Math.PI*f.x+t)*a.x;const gY=(x:number)=>Math.pow(x*py.x,py.y)+Math.sin(x*Math.PI*f.y+t)*a.y;return new THREE.Vector3(gX(p)-gX(p+.01),gY(p)-gY(p+.01),0).multiply(new THREE.Vector3(-2,-4,0)).add(new THREE.Vector3(0,0,-10));}},
};

const FALLBACK_DIST_UNIFORMS = { uDistortionX:{value:new THREE.Vector2(80,3)}, uDistortionY:{value:new THREE.Vector2(-40,2.5)} };
const FALLBACK_DIST_VERTEX = `#define PI 3.14159265358979\nuniform vec2 uDistortionX;uniform vec2 uDistortionY;float nsin(float v){return sin(v)*.5+.5;}vec3 getDistortion(float p){p=clamp(p,0.,1.);return vec3(uDistortionX.r*nsin(p*PI*uDistortionX.g-PI/2.),uDistortionY.r*nsin(p*PI*uDistortionY.g-PI/2.),0.);}`;

/* ─────────────────────────────────────────────────────────── */
/*  Shader chunks                                               */
/* ─────────────────────────────────────────────────────────── */
const fogP  = THREE.ShaderChunk['fog_pars_fragment'];
const fogF  = THREE.ShaderChunk['fog_fragment'];
const fogPV = THREE.ShaderChunk['fog_pars_vertex'];
const fogV  = THREE.ShaderChunk['fog_vertex'];

const CAR_FRAG = `#define USE_FOG;\n${fogP}\nvarying vec3 vColor;varying vec2 vUv;uniform vec2 uFade;void main(){float a=smoothstep(uFade.x,uFade.y,vUv.x);gl_FragColor=vec4(vColor,a);if(gl_FragColor.a<.0001)discard;\n${fogF}\n}`;
const CAR_VERT = `#define USE_FOG;\n${fogPV}\nattribute vec3 aOffset;attribute vec3 aMetrics;attribute vec3 aColor;uniform float uTravelLength;uniform float uTime;varying vec2 vUv;varying vec3 vColor;\n#include <getDistortion_vertex>\nvoid main(){vec3 t=position.xyz;t.xy*=aMetrics.r;t.z*=aMetrics.g;t.z+=aMetrics.g-mod(uTime*aMetrics.b+aOffset.z,uTravelLength);t.xy+=aOffset.xy;t.xyz+=getDistortion(abs(t.z/uTravelLength));vec4 mvPosition=modelViewMatrix*vec4(t,1.);gl_Position=projectionMatrix*mvPosition;vUv=uv;vColor=aColor;\n${fogV}\n}`;
const STICK_FRAG = `#define USE_FOG;\n${fogP}\nvarying vec3 vColor;void main(){gl_FragColor=vec4(vColor,1.);\n${fogF}\n}`;
const STICK_VERT = `#define USE_FOG;\n${fogPV}\nattribute float aOffset;attribute vec3 aColor;attribute vec2 aMetrics;uniform float uTravelLength;uniform float uTime;varying vec3 vColor;mat4 rotY(float a){return mat4(cos(a),0,sin(a),0,0,1,0,0,-sin(a),0,cos(a),0,0,0,0,1);}\n#include <getDistortion_vertex>\nvoid main(){vec3 t=position.xyz;t.xy*=vec2(aMetrics.x,aMetrics.y);float tm=mod(uTime*120.+aOffset,uTravelLength);t=(rotY(3.14/2.)*vec4(t,1.)).xyz;t.z+=-uTravelLength+tm;t.xyz+=getDistortion(abs(t.z/uTravelLength));t.y+=aMetrics.y/2.;t.x+=-aMetrics.x/2.;vec4 mvPosition=modelViewMatrix*vec4(t,1.);gl_Position=projectionMatrix*mvPosition;vColor=aColor;\n${fogV}\n}`;
const ROAD_VERT = `#define USE_FOG;\nuniform float uTime;\n${fogPV}\nuniform float uTravelLength;varying vec2 vUv;\n#include <getDistortion_vertex>\nvoid main(){vec3 t=position.xyz;vec3 d=getDistortion((t.y+uTravelLength/2.)/uTravelLength);t.x+=d.x;t.z+=d.y;t.y+=-d.z;vec4 mvPosition=modelViewMatrix*vec4(t,1.);gl_Position=projectionMatrix*mvPosition;vUv=uv;\n${fogV}\n}`;
const ISLAND_FRAG = `#define USE_FOG;\nvarying vec2 vUv;uniform vec3 uColor;uniform float uTime;\n${fogP}\nvoid main(){gl_FragColor=vec4(uColor,1.);\n${fogF}\n}`;
const ROAD_FRAG = `#define USE_FOG;\nvarying vec2 vUv;uniform vec3 uColor;uniform float uTime;uniform float uLanes;uniform vec3 uBrokenLinesColor;uniform vec3 uShoulderLinesColor;uniform float uShoulderLinesWidthPercentage;uniform float uBrokenLinesWidthPercentage;uniform float uBrokenLinesLengthPercentage;\n${fogP}\nvoid main(){vec2 uv=vUv;uv.y=mod(uv.y+uTime*.05,1.);float lW=1./uLanes;float bLW=lW*uBrokenLinesWidthPercentage;float bLines=step(1.-bLW,fract(uv.x*2.))*step(1.-uBrokenLinesLengthPercentage,fract(uv.y*10.));float sLines=step(1.-bLW,fract((uv.x-lW*(uLanes-1.))*2.))+step(bLW,uv.x);bLines=mix(bLines,sLines,uv.x);vec3 color=uColor;gl_FragColor=vec4(color,1.);\n${fogF}\n}`;

/* ─────────────────────────────────────────────────────────── */
/*  Scene classes                                               */
/* ─────────────────────────────────────────────────────────── */
function makeMat(frag:string, vert:string, transparent:boolean, uniforms:Record<string,{value:unknown}>, dist:Distortion|undefined) {
  const mat = new THREE.ShaderMaterial({ fragmentShader:frag, vertexShader:vert, transparent, side:THREE.DoubleSide,
    uniforms:Object.assign({},uniforms) });
  mat.onBeforeCompile = (s:{ vertexShader:string }) => {
    s.vertexShader = s.vertexShader.replace('#include <getDistortion_vertex>', dist?.getDistortion ?? '');
  };
  return mat;
}

class CarLights {
  mesh!:THREE.Mesh;
  constructor(private webgl:App, private opts:HyperspeedOptions, private colors:number[], private speed:[number,number], private fade:THREE.Vector2){}
  init(){
    const o=this.opts;
    const tube = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0,0,0),new THREE.Vector3(0,0,-1)),40,1,8,false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const geo = new THREE.InstancedBufferGeometry().copy(tube as any);
    geo.instanceCount = o.lightPairsPerRoadWay*2;
    const lW=o.roadWidth/o.lanesPerRoad, aO:number[]=[],aM:number[]=[],aC:number[]=[];
    const cols = this.colors.map(c=>new THREE.Color(c));
    for(let i=0;i<o.lightPairsPerRoadWay;i++){
      const r=rand(o.carLightsRadius),l=rand(o.carLightsLength),sp=rand(this.speed);
      let lx=(i%o.lanesPerRoad)*lW-o.roadWidth/2+lW/2+rand(o.carShiftX)*lW;
      const cw=rand(o.carWidthPercentage)*lW,oy=rand(o.carFloorSeparation)+r*1.3,oz=-rand(o.length);
      aO.push(lx-cw/2,oy,oz,lx+cw/2,oy,oz);
      aM.push(r,l,sp,r,l,sp);
      const c=pick(cols); aC.push(c.r,c.g,c.b,c.r,c.g,c.b);
    }
    geo.setAttribute('aOffset',new THREE.InstancedBufferAttribute(new Float32Array(aO),3,false));
    geo.setAttribute('aMetrics',new THREE.InstancedBufferAttribute(new Float32Array(aM),3,false));
    geo.setAttribute('aColor',new THREE.InstancedBufferAttribute(new Float32Array(aC),3,false));
    const dist = typeof o.distortion==='object' ? o.distortion : undefined;
    const mat = makeMat(CAR_FRAG,CAR_VERT,true,Object.assign({uTime:{value:0},uTravelLength:{value:o.length},uFade:{value:this.fade}},this.webgl.fog,dist?.uniforms??{}),dist);
    this.mesh=new THREE.Mesh(geo,mat); this.mesh.frustumCulled=false;
    this.webgl.scene.add(this.mesh);
  }
  update(t:number){(this.mesh.material as THREE.ShaderMaterial).uniforms.uTime.value=t;}
}

class LightsSticks {
  mesh!:THREE.Mesh;
  constructor(private webgl:App, private opts:HyperspeedOptions){}
  init(){
    const o=this.opts;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const geo=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1) as any);
    geo.instanceCount=o.totalSideLightSticks;
    const step=o.length/(o.totalSideLightSticks-1),aO:number[]=[],aC:number[]=[],aM:number[]=[];
    const col=new THREE.Color(o.colors.sticks);
    for(let i=0;i<o.totalSideLightSticks;i++){
      aO.push((i-1)*step*2+step*Math.random());
      aC.push(col.r,col.g,col.b);
      aM.push(rand(o.lightStickWidth),rand(o.lightStickHeight));
    }
    geo.setAttribute('aOffset',new THREE.InstancedBufferAttribute(new Float32Array(aO),1,false));
    geo.setAttribute('aColor',new THREE.InstancedBufferAttribute(new Float32Array(aC),3,false));
    geo.setAttribute('aMetrics',new THREE.InstancedBufferAttribute(new Float32Array(aM),2,false));
    const dist=typeof o.distortion==='object'?o.distortion:undefined;
    const mat=makeMat(STICK_FRAG,STICK_VERT,false,Object.assign({uTravelLength:{value:o.length},uTime:{value:0}},this.webgl.fog,dist?.uniforms??{}),dist);
    this.mesh=new THREE.Mesh(geo,mat); this.mesh.frustumCulled=false;
    this.webgl.scene.add(this.mesh);
  }
  update(t:number){(this.mesh.material as THREE.ShaderMaterial).uniforms.uTime.value=t;}
}

class Road {
  uTime={value:0}; left!:THREE.Mesh; right!:THREE.Mesh; island!:THREE.Mesh;
  constructor(private webgl:App, private opts:HyperspeedOptions){}
  makePlane(side:number, isRoad:boolean){
    const o=this.opts,dist=typeof o.distortion==='object'?o.distortion:undefined;
    const geo=new THREE.PlaneGeometry(isRoad?o.roadWidth:o.islandWidth,o.length,20,100);
    let u:Record<string,{value:unknown}>={uTravelLength:{value:o.length},uColor:{value:new THREE.Color(isRoad?o.colors.roadColor:o.colors.islandColor)},uTime:this.uTime};
    if(isRoad) u=Object.assign(u,{uLanes:{value:o.lanesPerRoad},uBrokenLinesColor:{value:new THREE.Color(o.colors.brokenLines)},uShoulderLinesColor:{value:new THREE.Color(o.colors.shoulderLines)},uShoulderLinesWidthPercentage:{value:o.shoulderLinesWidthPercentage},uBrokenLinesLengthPercentage:{value:o.brokenLinesLengthPercentage},uBrokenLinesWidthPercentage:{value:o.brokenLinesWidthPercentage}});
    const mat=makeMat(isRoad?ROAD_FRAG:ISLAND_FRAG,ROAD_VERT,false,Object.assign(u,this.webgl.fog,dist?.uniforms??{}),dist);
    const mesh=new THREE.Mesh(geo,mat);
    mesh.rotation.x=-Math.PI/2; mesh.position.z=-o.length/2;
    mesh.position.x+=(o.islandWidth/2+o.roadWidth/2)*side;
    this.webgl.scene.add(mesh); return mesh;
  }
  init(){this.left=this.makePlane(-1,true);this.right=this.makePlane(1,true);this.island=this.makePlane(0,false);}
  update(t:number){this.uTime.value=t;}
}

/* ─────────────────────────────────────────────────────────── */
/*  App                                                         */
/* ─────────────────────────────────────────────────────────── */
class App {
  renderer:THREE.WebGLRenderer; composer:EffectComposer;
  camera:THREE.PerspectiveCamera; scene:THREE.Scene; clock=new THREE.Clock();
  fog:Record<string,{value:unknown}>; disposed=false;
  road:Road; leftCars:CarLights; rightCars:CarLights; sticks:LightsSticks;
  fovTarget:number; speedUpTarget=0; speedUp=0; timeOffset=0;

  constructor(private container:HTMLElement, private opts:HyperspeedOptions){
    if(!opts.distortion) opts.distortion={uniforms:FALLBACK_DIST_UNIFORMS,getDistortion:FALLBACK_DIST_VERTEX};
    if(typeof opts.distortion==='string') opts.distortion=DISTORTIONS[opts.distortion]??DISTORTIONS.turbulentDistortion;

    const w=container.clientWidth||container.offsetWidth||1;
    const h=container.clientHeight||container.offsetHeight||1;

    this.renderer=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    this.renderer.setSize(w,h,false);
    this.renderer.domElement.style.cssText='width:100%;height:100%;display:block;';
    container.appendChild(this.renderer.domElement);

    this.composer=new EffectComposer(this.renderer);
    this.camera=new THREE.PerspectiveCamera(opts.fov,w/h,0.1,10000);
    this.camera.position.set(0,8,-5);
    this.scene=new THREE.Scene(); this.scene.background=null;
    const fogObj=new THREE.Fog(opts.colors.background,opts.length*.2,opts.length*500);
    this.scene.fog=fogObj;
    this.fog={fogColor:{value:fogObj.color},fogNear:{value:fogObj.near},fogFar:{value:fogObj.far}};

    this.fovTarget=opts.fov;
    this.road=new Road(this,opts);
    this.leftCars=new CarLights(this,opts,opts.colors.leftCars,opts.movingAwaySpeed,new THREE.Vector2(0,1-opts.carLightsFade));
    this.rightCars=new CarLights(this,opts,opts.colors.rightCars,opts.movingCloserSpeed,new THREE.Vector2(1,0+opts.carLightsFade));
    this.sticks=new LightsSticks(this,opts);

    this.tick=this.tick.bind(this);
    this.onResize=this.onResize.bind(this);
    this.onDown=this.onDown.bind(this);
    this.onUp=this.onUp.bind(this);
    window.addEventListener('resize',this.onResize);
  }

  initPasses(){
    const rp=new RenderPass(this.scene,this.camera);
    const bp=new EffectPass(this.camera,new BloomEffect({luminanceThreshold:.2,luminanceSmoothing:0,resolutionScale:.75}));
    const sp=new EffectPass(this.camera,new SMAAEffect({preset:SMAAPreset.LOW}));
    rp.renderToScreen=false; bp.renderToScreen=false; sp.renderToScreen=true;
    this.composer.addPass(rp); this.composer.addPass(bp); this.composer.addPass(sp);
  }

  async loadAssets(){
    return new Promise<void>(res=>{
      const m=new THREE.LoadingManager(res);
      const si=new Image(),ai=new Image();
      si.onload=()=>m.itemEnd('s'); ai.onload=()=>m.itemEnd('a');
      m.itemStart('s'); m.itemStart('a');
      si.src=SMAAEffect.searchImageDataURL; ai.src=SMAAEffect.areaImageDataURL;
    });
  }

  init(){
    this.initPasses();
    const o=this.opts;
    this.road.init();
    this.leftCars.init(); this.leftCars.mesh.position.x=-o.roadWidth/2-o.islandWidth/2;
    this.rightCars.init(); this.rightCars.mesh.position.x=o.roadWidth/2+o.islandWidth/2;
    this.sticks.init(); this.sticks.mesh.position.x=-(o.roadWidth+o.islandWidth/2);
    this.container.addEventListener('mousedown',this.onDown);
    this.container.addEventListener('mouseup',this.onUp);
    this.container.addEventListener('mouseleave',this.onUp);
    this.container.addEventListener('touchstart',this.onDown,{passive:true});
    this.container.addEventListener('touchend',this.onUp,{passive:true});
    this.tick();
  }

  onDown(e:Event){if(this.opts.onSpeedUp)this.opts.onSpeedUp(e as MouseEvent);this.fovTarget=this.opts.fovSpeedUp;this.speedUpTarget=this.opts.speedUp;}
  onUp(e:Event){if(this.opts.onSlowDown)this.opts.onSlowDown(e as MouseEvent);this.fovTarget=this.opts.fov;this.speedUpTarget=0;}

  onResize(){
    const w=this.container.clientWidth,h=this.container.clientHeight;
    if(!w||!h)return;
    this.renderer.setSize(w,h,false);
    this.camera.aspect=w/h; this.camera.updateProjectionMatrix();
    this.composer.setSize(w,h);
  }

  tick(){
    if(this.disposed)return;
    // Auto-resize every frame (catches container size changes without window resize)
    const w=this.container.clientWidth,h=this.container.clientHeight;
    const c=this.renderer.domElement;
    if(w>0&&h>0&&(c.width!==w||c.height!==h)){
      this.renderer.setSize(w,h,false);
      this.camera.aspect=w/h; this.camera.updateProjectionMatrix();
      this.composer.setSize(w,h);
    }
    const dt=this.clock.getDelta();
    const lp=Math.exp(-(-60*Math.log2(.9))*dt);
    this.speedUp+=lerp(this.speedUp,this.speedUpTarget,lp,.00001);
    this.timeOffset+=this.speedUp*dt;
    const t=this.clock.elapsedTime+this.timeOffset;
    this.leftCars.update(t); this.rightCars.update(t); this.sticks.update(t); this.road.update(t);
    const fc=lerp(this.camera.fov,this.fovTarget,lp);
    if(fc!==0){this.camera.fov+=fc*dt*6;this.camera.updateProjectionMatrix();}
    if(typeof this.opts.distortion==='object'&&this.opts.distortion.getJS){
      const d=this.opts.distortion.getJS(.025,t);
      this.camera.lookAt(this.camera.position.x+d.x,this.camera.position.y+d.y,this.camera.position.z+d.z);
    }
    this.composer.render(dt);
    requestAnimationFrame(this.tick);
  }

  dispose(){
    this.disposed=true;
    window.removeEventListener('resize',this.onResize);
    this.scene.traverse(o=>{
      const m=o as THREE.Mesh;
      if(!m.isMesh)return;
      m.geometry?.dispose();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const mat=m.material as any;
      if(Array.isArray(mat))mat.forEach((x:THREE.Material)=>x.dispose()); else mat?.dispose();
    });
    this.renderer.dispose(); this.renderer.forceContextLoss();
    this.renderer.domElement.parentNode?.removeChild(this.renderer.domElement);
    this.composer.dispose();
  }
}

/* ─────────────────────────────────────────────────────────── */
/*  Default: orange brand colors                                */
/* ─────────────────────────────────────────────────────────── */
const DEFAULTS: HyperspeedOptions = {
  distortion:'turbulentDistortion', length:400, roadWidth:10, islandWidth:2, lanesPerRoad:4,
  fov:90, fovSpeedUp:150, speedUp:2, carLightsFade:.4,
  totalSideLightSticks:20, lightPairsPerRoadWay:40,
  shoulderLinesWidthPercentage:.05, brokenLinesWidthPercentage:.1, brokenLinesLengthPercentage:.5,
  lightStickWidth:[.12,.5], lightStickHeight:[1.3,1.7],
  movingAwaySpeed:[60,80], movingCloserSpeed:[-120,-160],
  carLightsLength:[400*.03,400*.2], carLightsRadius:[.05,.14],
  carWidthPercentage:[.3,.5], carShiftX:[-.8,.8], carFloorSeparation:[0,5],
  colors:{
    roadColor:0x080808, islandColor:0x0a0a0a, background:0x000000,
    shoulderLines:0x131318, brokenLines:0x131318,
    leftCars:[0xf97316,0xea580c,0xc2410c],   // tail lights — orange
    rightCars:[0xfbbf24,0xfde68a,0xf59e0b],  // headlights — amber
    sticks:0xf97316,
  },
};

/* ─────────────────────────────────────────────────────────── */
/*  React component                                             */
/* ─────────────────────────────────────────────────────────── */
const Hyperspeed: FC<HyperspeedProps> = ({ effectOptions={} }) => {
  const ref = useRef<HTMLDivElement>(null);
  const app = useRef<App|null>(null);

  useEffect(()=>{
    const el = ref.current;
    if(!el) return;
    if(app.current){app.current.dispose();app.current=null;}

    const opts:HyperspeedOptions={...DEFAULTS,...effectOptions,colors:{...DEFAULTS.colors,...effectOptions.colors}};

    let instance:App;

    // Use ResizeObserver so Three.js only boots once the container actually has pixels
    const ro = new ResizeObserver((entries)=>{
      const {width,height}=entries[0].contentRect;
      if(width>0 && height>0 && !app.current){
        ro.disconnect();
        instance = new App(el, opts);
        app.current = instance;
        instance.loadAssets().then(()=>instance.init());
      }
    });
    ro.observe(el);

    return ()=>{
      ro.disconnect();
      app.current?.dispose();
      app.current=null;
    };
  },[effectOptions]);

  return (
    <div
      ref={ref}
      style={{ position:'absolute', inset:0, width:'100%', height:'100%', overflow:'hidden' }}
    />
  );
};

export default Hyperspeed;
