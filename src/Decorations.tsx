import { useTreeTheme } from './TreeTheme'
import { samplePattern, ShapeContext } from './shape'
import { useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries, TAU, height, radius } from './layout'
import type { Quality, TreeState } from './settings'

function decorationData(count: number) {
  const rand = randomSeries(321)
  const start = new Float32Array(count * 3), target = new Float32Array(count * 3)
  const info = new Float32Array(count * 4)
  const balls: number[] = []
  for(let i=0; i<count; i++){
    const h=.085+.9*Math.pow(rand(),.7), a=rand()*TAU, r=radius*h+.045
    const j=3*i
    target[j]=Math.sin(a)*r
    target[j+1]=height*(.5-h)
    target[j+2]=Math.cos(a)*r
    start[j]=rand()*48-24
    start[j+1]=rand()*40-20
    start[j+2]=rand()*46-23
    const k=i*4
    info[k]=(.35+.47*rand()) * (.8+.2*h)
    info[k+1]=i%12===7 ? 2 : i%6===4 ? 1 : 0
    info[k+2]=rand()*TAU
    if (info[k+1]===0) balls.push(i)
    if (info[k+1]===2) info[k+3]=i%24===7 ? 0 : 1
  }
  // Rank the existing hangers once per quality level. Four of the seven
  // large parcels count towards the 29% blue share of all ornaments.
  const quota=Math.round((count+7)*.29)-4
  const gap=Math.min(2.5, height/Math.sqrt(count))
  const blue: number[] = [], rest: number[] = []
  balls.sort((a,b)=>info[b*4]-info[a*4])
  for(const i of balls){
    const spaced=blue.length<quota && blue.every(j=>Math.hypot(
      target[i*3]-target[j*3], target[i*3+1]-target[j*3+1], target[i*3+2]-target[j*3+2]
    )>=gap)
    if(spaced) blue.push(i)
    else rest.push(i)
  }
  // For denser layouts fill any remaining spots with the largest available balls.
  blue.push(...rest.splice(0,quota-blue.length))
  blue.forEach((i,n)=>{ info[i*4+3]=2+n%2 })
  const pale=[0,1,4] // pearl, silver, violet
  rest.forEach((i,n)=>{ info[i*4+3]=pale[n%3] })
  return {
    position: new THREE.BufferAttribute(start,3),
    goal: new THREE.BufferAttribute(target,3),
    details: new THREE.BufferAttribute(info,4),
  }
}

// One vertex per bauble, parcel or striped sweet. Shade the curved surface in
// view space to keep specular highlights smooth at any zoom.
export function Decorations({state,quality}:{state: TreeState; quality: Quality}) {
  const { shapeAmount, pattern, progress, figureMix, turn } = useContext(ShapeContext)
  const attributes = useMemo(()=>decorationData(quality.elements),[quality.elements])
  const theme = useTreeTheme()
  const uniforms=useMemo(()=>({ ...theme, shapeAmount, pattern, progress, figureMix, turn, formed:{value:0}, zoom:{value:1}, time:{value:0} }),[theme,shapeAmount,pattern,progress,figureMix,turn])
  useFrame(({clock,gl,size},dt)=>{
    uniforms.formed.value=THREE.MathUtils.damp(uniforms.formed.value,state==='CHAOS'?0:1,3.1,Math.min(.1,dt))
    uniforms.zoom.value=size.height*gl.getPixelRatio()*1.207
    uniforms.time.value=clock.elapsedTime
  })
  return <points frustumCulled={false}>
    <bufferGeometry key={quality.elements} attributes={attributes}/>
    <shaderMaterial uniforms={uniforms} transparent vertexShader={`
      uniform float formed,zoom,time,shapeAmount;
      ${samplePattern}
      attribute vec3 goal;
      attribute vec4 details;
      uniform vec3 tBalls[5],tGloss[6];
      uniform vec2 tIce,tFlecks;
      uniform float tMotion,tPrism;
      varying vec3 tint,shape,finish;
      void main(){
        float f=smoothstep(0.,1.,formed);
        vec4 mv=modelViewMatrix*vec4(mix(position,goal,f),1.);
        if (shapeAmount>0.) {
          vec3 target=patternPoint(readPattern(gl_VertexID*97+11,0).xyz,time);
          target.z+=.35;
          mv.xyz=mix(mv.xyz,target,shapeAmount);
        }
        gl_Position=projectionMatrix*mv;
        float itemScale = details.y == 1.0 ? 1.25 : (details.y == 2.0 ? tIce.y : 1.0);
        gl_PointSize=clamp(details.x*itemScale*zoom/-mv.z,2.,160.)*mix(1.,.73*figureMix,shapeAmount);
        if(shapeAmount*(1.-figureMix)>=.99) gl_Position=vec4(2.,2.,2.,1.);
        int slot=gl_VertexID%5;
        float dust=slot==1?tFlecks.x:(slot==3?tFlecks.y:0.);
        if(details.y==1.) dust=slot==1||slot==3?tFlecks.y:0.;
        if(details.y==2.) dust=0.;
        gl_PointSize*=1.+.86*dust;
        finish=vec3(float(slot),dust,.8+.2*tMotion*sin(time*1.62+details.z));
        tint=mix(tBalls[slot],tBalls[int(details.w)],tIce.x)*depthLight(mv.xyz);
        if(details.y==2.) tint=mix(tGloss[3],tBalls[1],details.w*tIce.x);
        float angle=details.z+sin(time*(.28+details.x)+details.z)*mix(1.85,.12,f);
        if(details.y==0.) angle+=tPrism*.64*modelViewMatrix[0].z;
        shape=vec3(cos(angle),sin(angle),details.y);
      }`} fragmentShader={`
      uniform vec3 tGloss[6];
      uniform vec4 tFinish,tParticles;
      uniform float tPrism;
      uniform vec2 tIce;
      varying vec3 tint,shape,finish;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        vec3 color;
        float alpha=1.;
        float sparkle=0.;
        vec3 goldTint=vec3(0.);
        // Former gold baubles become small emissive four-point glints.
        if(finish.y>0.) {
          vec2 q=abs(p);
          float arm=(1.-smoothstep(0.,.11,min(q.x,q.y)))*(1.-sqrt(r));
          float halo=1.-smoothstep(0.,.82,r);
          float core=1.-smoothstep(.004,.07,r);
          sparkle=clamp((arm+.23*halo*halo+.81*core)*finish.z,0.,1.);
          goldTint=mix(vec3(1.,.62,.11),vec3(1.,.94,.71),core);
          // Keep the solid ornament's original diameter while it fades away.
          p*=1.+.86*finish.y;
          r=dot(p,p);
          if(finish.y>.999 || r>1.) {
            if(finish.y*sparkle<.025) discard;
            gl_FragColor=vec4(goldTint,finish.y*sparkle);
            return;
          }
        }
        if(shape.z<.5){
          if(r>1.) discard;
          vec3 n=vec3(p,sqrt(1.-r));
          float light=max(0.,dot(n,vec3(-.38,-.63,.68)));
          float spec=max(0.,dot(n,vec3(-.33,-.49,.806)));
          float rim=r*r*r;
          // Keep the broad satin highlight dimmer than the emissive garland.
          float frost=tIce.x*smoothstep(.25,.7,tint.r);
          color=tint*(.41+.65*light-.09*frost);
          color+=tGloss[0]*(.19*rim+tFinish.z*pow(spec,tFinish.y)+.24*pow(spec,8.))*(1.-.64*frost);
          color+=tGloss[1]*smoothstep(.52,.91,p.y);
          if(tParticles.y>0.) {
            // Frosted silver alternates with pale, sharply cut crystal.
            vec3 silver=tint*(.62+.33*light)+.1*tGloss[0]*pow(spec,6.);
            if(finish.x!=1. && finish.x!=4.) {
              vec2 facet=mat2(shape.x,-shape.y,shape.y,shape.x)*p;
              // Octagonal crown, pale table and alternating pavilion facets.
              vec2 q=abs(facet);
              float oct=max(max(q.x,q.y),.7071*(q.x+q.y));
              if(oct>.96 && tParticles.y>.999) discard;
              float plane=.52+.25*step(q.x,q.y)+.18*step(.0,facet.x*facet.y);
              vec3 prism=tint*(plane+.14*n.z)+tGloss[0]*(.26*rim+.47*pow(spec,18.));
              if(tPrism>0.) {
                float bevel=smoothstep(.28,.36,oct)*(1.-smoothstep(.78,.89,oct));
                float side=step(.4142*max(q.x,q.y),min(q.x,q.y));
                float glint=smoothstep(.78,.96,spec);
                prism+=tPrism*bevel*((side-.5)*.27+glint*vec3(.11,.16,.22));
                prism+=tPrism*smoothstep(.79,.965,oct)*vec3(.13,.22,.28);
              }
              silver=mix(prism,tGloss[0],.55*(1.-smoothstep(.28,.36,oct)));
              alpha=mix(alpha,.78+.22*rim,tParticles.y);
            }
            color=mix(color,silver,tParticles.y);
          }
          if(tParticles.x>0.) {
            float gold=tParticles.x;
            float reflection=pow(spec,48.);
            if(finish.x==0. || finish.x==4.) {
              // Thin amber shell with a reflected arc on the far side.
              float arc=1.-smoothstep(.01,.14,abs(length(p-vec2(-.12,-.17))-.9));
              float edge=smoothstep(.56,1.,r);
              vec3 glass=tint*(.72+.28*p.y)+tGloss[0]*(.63*edge+.72*arc+.91*reflection);
              color=mix(color,glass,gold);
              alpha=mix(alpha,clamp(.38+.52*edge+.46*arc+reflection,.38,1.),gold);
            } else if(finish.x==2.) {
              color=mix(color,tint*(.67+.31*light)+.12*tGloss[0]*pow(spec,5.),gold);
            } else if(finish.x==3.) {
              float facet=step(abs(p.x),abs(p.y))*.24+step(0.,p.x*p.y)*.19;
              color=mix(color,tint*(.54+facet+.18*n.z)+tGloss[0]*reflection,gold);
            } else {
              color+=gold*tGloss[0]*(.16+.23*rim);
            }
          }
        } else {
          vec2 uv=mat2(shape.x,-shape.y,shape.y,shape.x)*p;
          if(shape.z<1.5) {
            if(max(abs(uv.x),abs(uv.y))>.69) {
              if(finish.y*sparkle<.025) discard;
              gl_FragColor=vec4(goldTint,finish.y*sparkle);
              return;
            }
            color=mix(mix(tint,tGloss[5],tFinish.w),tGloss[2],step(min(abs(uv.x),abs(uv.y)),.105));
            color*=.98-.25*uv.y;
          } else {
            if(abs(uv.x)>.245||abs(uv.y)>.95) discard;
            color=mix(tint,tGloss[4],step(.5,fract(uv.y*2.+uv.x)));
            color*=1.-uv.x*uv.x*7.;
          }
        }
        color=mix(color,goldTint,finish.y);
        alpha=mix(alpha,sparkle,finish.y);
        color=mix(color,min(color,vec3(1.,.956,.784)),tParticles.x);
        gl_FragColor=vec4(color,alpha);
      }`}/>
  </points>
}
