import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { TreeState, Quality } from './settings'
import { height, radius, randomSeries, TAU } from './layout'


function branches(count: number) {
  const rand = randomSeries(4242)
  const roots = new Int16Array(count * 9)
  const tips = new Int16Array(count * 9)
  const cloud = new Int16Array(count * 9)
  const light = new Uint8Array(count * 9)
  // Build a whorl at each level, then distribute sprays along its branches.
  // Outer shoots turn upwards and get the most light.
  for (let i = 0; i < count; ++i) {
    const row = Math.min(11, Math.floor(12 * Math.pow(rand(), .64)))
    const h = (row + 1) / 12
    const lobes = 7 + row
    const azimuth = Math.floor(rand() * lobes) * TAU / lobes + row * 2.4
    const spread = rand() * 2 - 1
    const u = Math.pow(rand(), .44)
    const a = azimuth + spread * (1.32 - .52*u) * Math.PI / lobes
    const r = radius * h * (.09 + .855*u) * (1 - .115*spread*spread + .045*Math.sin(azimuth*9))
    const y = height/2 - height*h + (1-u)*2.85 + Math.sin(azimuth*3)*.24 + .7*(rand()-.5) + .33 * spread*spread
    const j = i * 9
    const taper = Math.min(1, Math.max(0,(11.35-y)*.65))
    roots[j] = (Math.sin(a)*r*taper)*2048
    roots[j+1] = (Math.min(11.1, y))*2048
    roots[j+2] = (Math.cos(a)*r*taper)*2048
    const lean = rand()
    const angle = a + spread*.7 + (rand()-.5)*2.2
    const length = (.28 + rand() * .52) * (.48 + .52*Math.sqrt(h))
    tips[j] = (Math.sin(angle)*length)*32767
    tips[j+1] = ((.85*lean - .6 + u*u*.34)*length)*32767
    tips[j+2] = (Math.cos(angle)*length)*32767
    const t = rand()*TAU, z = rand()*2-1, d = Math.cbrt(rand()) * 26
    const xz = Math.sqrt(1-z*z) * d
    cloud[j] = (Math.sin(t)*xz)*1024
    cloud[j+1] = (z*d)*1024
    cloud[j+2] = (Math.cos(t)*xz)*1024
    light[j] = (u*.6 + lean*.4)*255
    light[j+1] = rand()*255
    light[j+2] = rand()*255
    // Pack a contiguous triangle stream. Thousands of tiny instanced draws
    // have poor throughput on some mobile and software renderers.
    for (let k = 3; k < 9; k++) {
      roots[j+k] = roots[j+k-3]
      tips[j+k] = tips[j+k-3]
      cloud[j+k] = cloud[j+k-3]
      light[j+k] = light[j+k-3]
    }
  }
  return {roots, tips, cloud, light}
}

export function Foliage({ state, quality }: { state: TreeState; quality: Quality }) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const uniforms = useMemo(() => ({
    shapeAmount, pattern, progress, figureMix, turn, time: {value:0}, formed: {value:0}, width: {value:1}, pixel: {value:1}
  }), [shapeAmount, pattern, progress, figureMix, turn])
  const { roots, tips, cloud, light } = useMemo(() => branches(quality.foliage), [quality.foliage])
  useFrame(({ clock, gl, size }, dt) => {
    uniforms.time.value = clock.elapsedTime
    uniforms.pixel.value = 1 / (size.height * gl.getPixelRatio())
    uniforms.width.value = quality.needle
    uniforms.formed.value = THREE.MathUtils.damp(uniforms.formed.value, state === 'CHAOS' ? 0 : 1, 3.1, Math.min(dt,.1))
  })
  return <mesh frustumCulled={false}>
    <bufferGeometry key={quality.foliage}>
      <bufferAttribute attach="attributes-position" args={[roots, 3]}/>
      <bufferAttribute attach="attributes-shoot" args={[tips, 3, true]}/>
      <bufferAttribute attach="attributes-away" args={[cloud, 3]}/>
      <bufferAttribute attach="attributes-light" args={[light, 3, true]}/>
    </bufferGeometry>
    <shaderMaterial side={THREE.DoubleSide} uniforms={uniforms}
      vertexShader={`
        attribute vec3 shoot, away, light;
        uniform float time, formed, width, pixel, shapeAmount;
        ${samplePattern}
        varying vec3 tint;
        void main() {
          int idx=gl_VertexID%3;
          vec2 corner=idx==2?vec2(1.,0.):vec2(0.,float(idx)-.5);
          vec3 root=position*(1./2048.);
          vec3 cloud=away*(1./1024.);
          vec3 tip=shoot;
          float phase=light.b*6.283;
          float wave=sin(time*(.55+light.g)+phase);
          float f=smoothstep(.0, 1., formed);
          vec3 centre=mix(cloud, root, f);
          centre.y+=wave*mix(.65,.022,f);
          centre.x+=sin(time*.6+centre.y)*(.04*f+.4*(1.-f));
          vec4 mv=modelViewMatrix*vec4(centre,1.);
          vec3 targetTint=vec3(0.);
          float shimmer=0.;
          float ribbon=0.;
          float face=1.;
          float drift=smoothstep(.93,1.,light.b);
          if(shapeAmount>0.) {
            shimmer=.5+.5*sin(time*(1.5+light.g*1.5)+phase);
            int id=gl_VertexID/3;
            vec4 point=readPattern(id,0);
            vec4 material=readPattern(id,1);
            ribbon=material.a;
            vec3 n=normalize(turn*(material.rgb*2.-1.)+vec3(.001));
            face=.68+.89*max(0.,dot(n,vec3(-.56,.61,.56)));
            face+=.18*pow(1.-abs(n.z),3.);
            vec3 target=patternPoint(point.xyz,time);
            target.xy+=.055*vec2(wave,2.*shimmer-1.);
            target+=drift*figureMix*(n*(1.75+.76*wave)+vec3(wave,shimmer-.5,light.g));
            mv.xyz=mix(mv.xyz,target,shapeAmount);
            targetTint=material.rgb*(.75+.34*shimmer+.11*corner.x);
            targetTint+=vec3(1.,.88,.63)*smoothstep(.93,1.,shimmer)*point.w*.56;
          }
          vec3 dir=mat3(modelViewMatrix)*tip;
          vec2 perp=normalize(vec2(-dir.y,dir.x)+vec2(.0001));
          float px=max(.001, -mv.z*pixel*.828);
          float w=max(px*1.25,width*(.66+light.g*.68));
          w*=1.-.49*shapeAmount*figureMix;
          float speck=max(px*1.65, .028+.088*light.r);
          speck=mix(speck,max(px*2.05,.08+.105*shimmer),shapeAmount);
          float textAmount=shapeAmount*(1.-figureMix);
          float needles=mix(f,figureMix,shapeAmount);
          mv.xyz+=dir*(corner.x*needles)*(1.-.48*shapeAmount);
          mv.xy+=perp*corner.y*mix(speck,w,needles);
          mv.xy+=vec2(perp.y,-perp.x)*speck*(corner.x-.5)*(1.-needles);
          gl_Position=projectionMatrix*mv;
          float sun=light.r*light.r;
          vec3 green=mix(vec3(.016,.135,.115),vec3(.12,.61,.37),sun);
          green+=vec3(.18,.19,.14)*max(0.,light.g-.64);
          green*=.56+corner.x*.8;
          if(light.b>.964) green=mix(green,vec3(.69,.95,.82),.64*corner.x+.13);
          vec3 sparks=mix(vec3(.18,.72,.55),vec3(1.,.82,.46),step(.62,light.g));
          tint=mix(sparks*(.68+.28*wave+.18*corner.x),green,f);
          // Keep each pine needle's original material. Only the bow and
          // the ribbon catch a concentrated gold reflection.
          float lightLevel=face*depthLight(mv.xyz);
          vec3 evergreen=green*lightLevel*(1.08+.4*shimmer);
          evergreen+=vec3(.8,.62,.32)*drift*(.1+.9*shimmer);
          vec3 trim=vec3(1.,.69,.22)*lightLevel*(.92+.24*corner.x);
          tint=mix(tint,mix(evergreen,trim,ribbon),shapeAmount*figureMix);
          tint=mix(tint,targetTint,textAmount);
        }`}
      fragmentShader={`varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`}/>
  </mesh>
}
