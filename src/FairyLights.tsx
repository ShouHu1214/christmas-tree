import { useTreeTheme } from './TreeTheme'
import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { garlandStart, garlandSize } from './figures'
import { randomSeries } from './layout'
import * as THREE from 'three'
import type { Quality, TreeState } from './settings'

// A spiral, bulbs and the pool of light below the tree share one draw call.
export function FairyLights({ state, quality }: { state: TreeState; quality: Quality }) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const theme = useTreeTheme()
  const uniforms = useMemo(() => ({
    ...theme, rhythm:{value:new THREE.Vector2()},
    shapeAmount, pattern, progress, figureMix, turn, t: { value: 0 }, zoom: { value: 1 }, formed: { value: 0 }, shine: {value:0}
  }), [theme, shapeAmount, pattern, progress, figureMix, turn])
  const attributes = useMemo(() => {
    const rand = randomSeries(2497)
    const bulbs = quality.lights
    const ribbon = quality.bloom ? 1100 : 820
    const count = bulbs + ribbon + 1050
    const start = new Float32Array(count * 3)
    const target = new Float32Array(count * 3)
    const power = new Float32Array(count)
    for (let i=0; i<count; i++) {
      const lamp = i < bulbs
      const snow = i >= bulbs + ribbon
      const h = lamp ? Math.pow(rand(),.62) : Math.sqrt((i-bulbs)/ribbon)
      const angle = lamp || snow ? rand()*Math.PI*2 : h*29 + .85
      const r = snow ? 4 + rand()**1.3 * 11 : h*9 + (lamp ? .39 : .58 + rand()*.12)
      const y = snow ? -11.72 + Math.sin(angle*3)*.08 + rand()*.3 : 11.05-h*21.6 + (lamp ? 0 : rand()*.14)
      target.set([Math.sin(angle)*r, y, Math.cos(angle)*r], i*3)
      start.set([(rand()-.5)*60,(rand()-.5)*54,(rand()-.5)*55], i*3)
      power[i] = snow ? .12 + rand()**6 * .75 : lamp ? .9 + rand()*1.02 : i%16 ? .39 + rand()*.19 : 1.08
    }
    return {
      position: new THREE.BufferAttribute(start,3),
      dest: new THREE.BufferAttribute(target,3),
      power: new THREE.BufferAttribute(power,1),
    }
  }, [quality])
  useFrame(({clock,size,gl},delta) => {
    uniforms.t.value = clock.elapsedTime
    // Integrate the phase. Multiplying elapsed time by a changing tempo can
    // skip hundreds of cycles when switching themes after a long session.
    const tempo = theme.tLights.value[1]
    const dt = Math.min(.1,delta) * tempo * theme.tMotion.value
    uniforms.rhythm.value.x += dt * 1.4
    uniforms.rhythm.value.y += dt * (.033 - .063 * Math.abs(tempo-1))
    uniforms.shine.value = quality.bloom ? 1 : 0
    uniforms.zoom.value = size.height * gl.getPixelRatio() * 1.15
    uniforms.formed.value = THREE.MathUtils.damp(uniforms.formed.value,state === 'CHAOS' ? 0 : 1,3.1,Math.min(.1,delta))
  })
  return <points renderOrder={2} frustumCulled={false}>
    <bufferGeometry key={quality.lights} attributes={attributes}/>
    <shaderMaterial uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}
      vertexShader={`
        uniform float formed,zoom,t,shine,shapeAmount;
        ${samplePattern}
        uniform vec3 tBulbs[11];
        uniform vec4 tLights;
        uniform float tMotion,tDim;
        uniform vec2 rhythm,tStrandScale;
        attribute vec3 dest; attribute float power;
        varying vec3 col; varying float pulse, flare;
        void main(){
          int i=gl_VertexID;
          int strand=i-${quality.lights};
          bool edge=strand>=0 && strand<${quality.bloom ? 1100 : 820};
          pulse=.82+.18*tMotion*sin(rhythm.x+rhythm.y*position.z+position.x*6.);
          if (edge && tLights.z>0. && tMotion>0.) {
            float phase=fract(t*.165-(dest.y+11.)/30.);
            pulse+=tLights.z*smoothstep(.81,1.,sin(phase*6.283));
          }
          float textAmount=shapeAmount*(1.-figureMix);
          flare=shine*step(1.28,power)*smoothstep(.82,1.,pulse);
          vec3 p=mix(position,dest,smoothstep(0.,1.,formed));
          vec4 mv=modelViewMatrix*vec4(p,1.);
          // Keep the spiral and the light pool independently tinted in one draw.
          int colorIndex=strand<0 ? i%7 : (edge ? 7 : 9)+(i%4==0 ? 1 : 0);
          col=tBulbs[colorIndex]*(power<.7 ? .82 : 1.);
          float diameter=power;
          if (edge) diameter*=power<.9 ? tStrandScale.x : tStrandScale.y;
          if (shapeAmount>0.) {
            int id=edge ? ${garlandStart}+strand%${garlandSize} : (i*137)%${garlandStart};
            vec4 point=readPattern(id,0);
            vec3 glow=patternPoint(point.xyz,t);
            glow.z+=edge ? .18 : .26;
            if(strand>=${quality.bloom ? 1100 : 820}) {
              glow+=figureMix*position*(.072+.024*sin(t+position.y));
            }
            float spark= mix(.25,pow(.5+.5*sin(1.9*t+position.y),5.),tMotion);
            float join=shapeAmount*(i<180 ? 1. : figureMix);
            mv.xyz=mix(mv.xyz,glow,join);
            float size=edge ? .6+power*.6 : power*.96;
            flare=mix(flare,spark*shine,join);
            pulse=mix(pulse,(edge ? .86 : .53)+.28*spark,join);
            diameter=mix(diameter,size,join);
            diameter=mix(diameter,.72+1.98*spark*point.w,textAmount);
            pulse*=1.-textAmount*(i<180 ? .38 : 1.);
            col=mix(col,vec3(1.,.79,.51),textAmount);
          }
          pulse*=depthLight(mv.xyz)*mix(tLights.x*tDim,1.,textAmount);
          flare*=tMotion;
          gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(diameter*zoom/-mv.z,1.,98.);
        }`}
      fragmentShader={`
        uniform vec4 tLights,tParticles;
        varying vec3 col; varying float pulse, flare;
        void main() {
          vec2 p=2.*gl_PointCoord-1.;
          float r=length(p);
          if(r>1.) discard;
          float core=1.-smoothstep(.055,.16,r);
          float halo=1.-r;
          halo=halo*halo*halo;
          float ray=flare*max(0.,1.-min(abs(p.x),abs(p.y))*26.)*(1.-r);
          vec3 glow=col*(.76+.45*core)+.55*core;
          if(tParticles.x>0.) {
            vec3 warm=mix(col*.84,vec3(1.,.95,.76),core*.76);
            glow=mix(glow,warm,tParticles.x);
          }
          glow*=1.-.23*tParticles.y;
          gl_FragColor=vec4(glow,pulse*min(1., .87*tLights.w*halo+.75*core+.56*ray));
        }`}/>
  </points>
}

export function StarShine() {
  const theme = useTreeTheme()
  return <mesh renderOrder={3}><planeGeometry/>
    <shaderMaterial uniforms={theme} transparent depthWrite={false} blending={THREE.AdditiveBlending}
      vertexShader={`varying vec2 coord; void main(){
        coord=uv-.5;
        vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);
        mv.xy+=position.xy*9.*length(modelMatrix[0].xyz);
        gl_Position=projectionMatrix*mv;
      }`}
      fragmentShader={`varying vec2 coord;
        uniform vec3 tTop[3];
        uniform vec4 tParticles;
        uniform vec2 tFlecks;
        uniform float tMotion,tDim,tPrism; void main(){
        float s=max(0.,1.-length(coord)*2.);
        float ray=pow(max(0.,1.-abs(coord.x*coord.y)*42.),9.);
        float radiance=tParticles.x+.36*tFlecks.y;
        float halo=(.66+ray*.49*tMotion)*pow(s,2.8);
        if(radiance>0.) {
          vec2 p=abs(coord);
          float crossRay=min(p.x,p.y);
          float diag=abs(p.x-p.y)*.7071;
          float beams=.88*(1.-smoothstep(0.,.009,crossRay))
                    +.48*(1.-smoothstep(0.,.006,diag));
          halo+=radiance*(.21*pow(s,2.)+tMotion*beams*s*s);
        }
        vec3 shine=tTop[2];
        if(tParticles.y>0.) {
          vec2 p=abs(coord);
          float d=min(p.x,abs(.5*p.x-.866*p.y));
          float beams=(1.-smoothstep(.0,.008,d))*s*s;
          halo=mix(halo,.46*s*s*s+1.26*beams*tMotion,tParticles.y);
          shine=mix(shine,vec3(.91,.77,1.),tParticles.y*tPrism*smoothstep(.05,.24,p.x));
        }
        gl_FragColor=vec4(shine,halo*tDim);
      }`}/>
  </mesh>
}
