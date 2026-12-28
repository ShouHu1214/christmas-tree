import { TreeParticles } from './TreeParticles'
import { useTreeTheme } from './TreeTheme'
import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { TreeState, Quality, Background } from './settings'
import { height, radius, randomSeries, TAU } from './layout'


const tiers = 12

function branches(count: number) {
  const rand = randomSeries(4242)
  const roots = new Int16Array(count * 9)
  const tips = new Int16Array(count * 9)
  const cloud = new Int16Array(count * 9)
  const light = new Uint8Array(count * 9)
  // Build a whorl at each level, then distribute sprays along its branches.
  // Outer shoots turn upwards and get the most light.
  for (let i = 0; i < count; ++i) {
    const row = Math.min(tiers-1, Math.floor(tiers * Math.pow(rand(), .64)))
    const h = (row + 1) / tiers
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
  // The geometry owns the attributes so Three can still find and free
  // their GPU buffers when a quality change disposes of this geometry.
  const attributes = {
    position: new THREE.BufferAttribute(roots,3),
    shoot: new THREE.BufferAttribute(tips,3,true),
    away: new THREE.BufferAttribute(cloud,3),
    light: new THREE.BufferAttribute(light,3,true),
  }
  return {roots, tips, light, attributes}
}

export function Foliage({ state, quality, background, economy }: {
  state: TreeState; quality: Quality; background: Background; economy: boolean
}) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const theme = useTreeTheme()
  const uniforms = useMemo(() => ({
    ...theme,
    shapeAmount, pattern, progress, figureMix, turn, time: {value:0}, formed: {value:0}, width: {value:1}, pixel: {value:1}
  }), [theme, shapeAmount, pattern, progress, figureMix, turn])
  const { roots, tips, light, attributes } = useMemo(() => branches(quality.foliage), [quality.foliage])
  useFrame(({ clock, gl, size }, dt) => {
    uniforms.time.value = clock.elapsedTime
    uniforms.pixel.value = 1 / (size.height * gl.getPixelRatio())
    uniforms.width.value = quality.needle
    uniforms.formed.value = THREE.MathUtils.damp(uniforms.formed.value, state === 'CHAOS' ? 0 : 1, 3.1, Math.min(dt,.1))
  })
  return <><mesh frustumCulled={false}>
    <bufferGeometry key={quality.foliage} attributes={attributes}/>
    <shaderMaterial side={THREE.DoubleSide} uniforms={uniforms}
      vertexShader={`
        attribute vec3 shoot, away, light;
        uniform float time, formed, width, pixel, shapeAmount, tMotion, tPrism;
        uniform vec3 tPine[4], tDust[4];
        uniform vec4 tFinish,tParticles;
        ${samplePattern}
        varying vec3 tint;
        void main() {
          int idx=gl_VertexID%3;
          vec2 corner=idx==2?vec2(1.,0.):vec2(0.,float(idx)-.5);
          vec3 root=position*(1./2048.);
          vec3 tip=shoot;
          float phase=light.b*6.283;
          float wave=sin(time*(.55+light.g)+phase);
          // Damping approaches zero asymptotically. Snap the invisible tail
          // so a settled cloud can skip all the branch and material work.
          float f=smoothstep(.001,.999,formed);
          vec4 mv=vec4(0.,0.,0.,1.);
          if(shapeAmount<1.) {
            vec3 centre=mix(away*(1./1024.),root,f);
            centre.y+=wave*mix(.65,.022,f);
            centre.x+=sin(time*.6+centre.y)*(.04*f+.4*(1.-f));
            mv=modelViewMatrix*vec4(centre,1.);
          }
          vec3 targetTint=vec3(0.);
          float shimmer=0.;
          float ribbon=0.;
          float face=1.;
          float drift=0.;
          float textAmount=shapeAmount*(1.-figureMix);
          if(shapeAmount>0.) {
            drift=smoothstep(.93,1.,light.b);
            shimmer=.5+tMotion*.5*sin(time*(1.5+light.g*1.5)+phase);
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
            if(textAmount>0.) {
              targetTint=material.rgb*(.75+.34*shimmer+.11*corner.x);
              targetTint+=vec3(1.,.88,.63)*smoothstep(.93,1.,shimmer)*point.w*.56;
            }
          }
          // Neighbouring facets grow out along the same branch. Keep a
          // non-zero radial vector even at the very tip of the tree.
          float crystal=tParticles.y*(1.-shapeAmount);
          vec3 branch=vec3(0.);
          float shell=0., row=0.;
          float needles=mix(f,figureMix,shapeAmount);
          if(tParticles.y>0. && needles>0.) {
            float h=(${height/2}. - root.y)/${height}.;
            vec3 radial=vec3(root.x,.01,root.z);
            float span=length(radial);
            radial/=span;
            branch=mat3(modelViewMatrix)*radial;
            shell=smoothstep(.62,1.02,span/max(.35,${radius}.*h));
            row=${TAU*tiers}*h;
            float mid=1.-smoothstep(.73,1.01,span/(${radius}.*clamp(h,.05,1.)));
            vec3 blade=radial*(.22+.40*light.g)-vec3(0.,.12+.35*mid,0.);
            tip=mix(tip,blade,crystal*f*(.26+.42*mid));
          }
          vec3 dir=mat3(modelViewMatrix)*tip;
          vec2 perp=normalize(vec2(-dir.y,dir.x)+vec2(.0001));
          float px=max(.001, -mv.z*pixel*.828);
          float w=0.;
          if(needles>0.) {
            w=max(px*1.25,width*(.66+light.g*.68));
            // Fill subpixel gaps without thickening scattered particles or figures.
            float cover=max(px*1.84,max(.285,width*1.45)*(.91+.26*light.g));
            w=mix(w,cover,crystal)*(1.-.49*shapeAmount*figureMix);
            mv.xyz+=dir*(corner.x*needles)*(1.-.48*shapeAmount);
          }
          if(needles<1.) {
            float speck=max(px*1.65,.028+.088*light.r);
            speck=mix(speck,max(px*2.05,.08+.105*shimmer),shapeAmount);
            w=mix(speck,w,needles);
            mv.xy+=vec2(perp.y,-perp.x)*speck*(corner.x-.5)*(1.-needles);
          }
          mv.xy+=perp*corner.y*w;
          gl_Position=projectionMatrix*mv;
          if(textAmount==1.) { tint=targetTint; return; }
          vec3 sparks=vec3(0.);
          if(f<1.) {
            sparks=mix(tDust[0],tDust[1],step(.62,light.g));
            sparks*=.68+.28*wave*tMotion+.18*corner.x;
            if(f==0. && shapeAmount==0.) { tint=sparks; return; }
          }
          float sun=light.r*light.r;
          vec3 pine=vec3(0.);
          if(max(tParticles.x,tParticles.y)<1.) {
            pine=mix(tPine[0],tPine[1],min(1.,sun*2.));
            pine=mix(pine,tPine[2],max(0.,sun*2.-1.));
            pine+=vec3(.18,.19,.14)*max(0.,light.g-.64);
            pine*=.56+corner.x*.8;
          }
          if(tParticles.x>0.) {
            // Preserve warm shadow at the bases and roll the tips into cream.
            float lit=clamp(.12+.7*sun+.18*light.g+.12*corner.x,0.,1.);
            vec3 gold=mix(tPine[0],tPine[1],min(1.,lit*2.));
            gold=mix(gold,tPine[2],max(0.,lit*2.-1.));
            gold*=.71+.31*corner.x+.06*light.g;
            float spark=smoothstep(.76,1.,light.b)*corner.x;
            gold=mix(gold,tPine[3],spark*(.26+.74*tMotion*smoothstep(.58,.99,wave)));
            pine=mix(pine,min(gold,tPine[3]),tParticles.x);
          }
          if(tParticles.y>0.) {
            // Share the broad reflection and shadows across each tier.
            // Only the brightest bevels get a narrow, view-dependent glint.
            vec3 axis=dir*inversesqrt(max(dot(dir,dir),.0001));
            float rim=1.-abs(branch.z);
            float band=smoothstep(.35,.95,dot(branch,vec3(-.66,.2,.72)));
            float cut=abs(dot(axis,vec3(-.49,.68,.54)));
            float plane=.16*smoothstep(.52,.91,cut);
            float silver=.19+.085*sun+.05*light.g+plane+.27*shell+.11*band+.17*corner.x+.21*corner.y;
            float shine=smoothstep(.965,1.,cut)*tMotion;
            vec3 glass=mix(tPine[0],tPine[1],smoothstep(.04,.7,silver));
            glass=mix(glass,tPine[2],smoothstep(.62,1.,silver));
            glass=mix(glass,tPine[3],min(1.,.75*shine+.31*corner.x));
            float back=1.-smoothstep(-.58,.26,branch.z);
            float tier=smoothstep(-.65,.78,sin(row-1.1+branch.x*1.8));
            float shade=1.08-.42*(1.-shell)-.51*back-.26*tier;
            glass=mix(vec3(.24,.30,.41),glass,clamp(shade,0.,1.));
            vec3 edgeTint=vec3(-.085,.012,.05)*rim*rim;
            if(tPrism>0.) {
              vec3 spectrum=mix(vec3(-.13,.09,.15),vec3(.08,-.08,.18),
                smoothstep(-.42,.38,axis.x));
              edgeTint+=spectrum*smoothstep(.68,.93,light.g)*smoothstep(.55,.96,1.-abs(axis.z));
            }
            pine=mix(pine,min(glass+edgeTint*tPrism,tPine[3]),tParticles.y);
          }
          // The direction of each shoot acts as a stable, inexpensive reflection axis.
          float reflection=max(0.,dot(dir,vec3(-.41,.36,.84))*1.2);
          reflection*=reflection;
          pine+=tPine[3]*tFinish.x*reflection*reflection*corner.x*tMotion;
          pine=mix(pine,min(pine,tPine[3]),tParticles.x);
          if(light.b>.964) pine=mix(pine,tPine[3],.64*corner.x+.13);
          tint=mix(sparks,pine,f);
          if(shapeAmount==0.) return;
          float lightLevel=face*depthLight(mv.xyz);
          vec3 evergreen=pine*lightLevel*(1.08+.4*shimmer);
          evergreen+=tDust[2]*drift*(.1+.9*shimmer);
          vec3 trim=tDust[3]*lightLevel*(.92+.24*corner.x);
          vec3 figure=mix(evergreen,trim,ribbon);
          // Bright needles need headroom on the illuminated faces of a figure.
          float luminous=tParticles.x+tParticles.y;
          if(luminous>0.) {
            float peak=max(figure.r,max(figure.g,figure.b));
            vec3 toned=figure/(1.+.7*max(0.,peak-.72));
            figure=mix(figure,min(toned,tPine[3]),luminous);
          }
          tint=mix(tint,figure,shapeAmount*figureMix);
          tint=mix(tint,targetTint,textAmount);
        }`}
      fragmentShader={`varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`}/>
  </mesh>
    <TreeParticles {...{quality,background,economy,roots,tips,light}} formed={uniforms.formed} clockTime={uniforms.time}/>
  </>
}
