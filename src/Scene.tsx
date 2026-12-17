import { memo, useMemo, useRef, useLayoutEffect, type ComponentRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  shaderMaterial,
  Float,
  Stars,
  Sparkles
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { MathUtils } from 'three';
import * as random from 'maath/random';
import type { SceneProps, Quality } from './settings';

import { FairyLights, StarShine } from './FairyLights'
import { PhotoOrnaments } from './PhotoOrnaments'

// --- 视觉配置 ---
const CONFIG = {
  colors: {
    gold: '#ffcb63',
    silver: '#ECEFF1',
    red: '#D32F2F',
    white: '#ffffff',
    giftColors: ['#b51c1e', '#ffb351', '#ffdc91', '#d0271a']
  },
  tree: { height: 22, radius: 9 }
};

// --- Shader Material (Foliage) ---
const FoliageMaterial = shaderMaterial(
  { uTime: 0, uSize: 0, uProgress: 0 },
  `uniform float uTime, uSize; uniform float uProgress; attribute vec3 aTargetPos; attribute float aRandom;
  varying float seed; varying float vMix;
  float cubicInOut(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - 0.5 * pow(2.0 - 2.0 * t, 3.0); }
  void main() {
    seed = aRandom;
    vec3 noise = vec3(sin(uTime * 1.5 + position.x), cos(uTime + position.y), sin(uTime * 1.5 + position.z)) * 0.15;
    float t = cubicInOut(uProgress);
    vec3 finalPos = mix(position, aTargetPos + noise, t);
    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_PointSize = clamp((uSize * (.07 + .3 * aRandom)) / -mvPosition.z, 1.4, 18.);
    gl_Position = projectionMatrix * mvPosition;
    vMix = t;
  }`,
  `varying float seed; varying float vMix;
  void main() {
    float r = distance(gl_PointCoord, vec2(0.5)); if (r > 0.5) discard;
    vec3 leaf=mix(vec3(.003,.035,.024),vec3(.008,.32,.13),pow(1.-seed,2.));
    if(seed<.055) leaf=vec3(.26,.75,.45);
    if(seed<.013) leaf=vec3(1.,.66,.19);
    gl_FragColor=vec4(leaf*(1.-r)*mix(1.8,1.,vMix),1.);
    #include <colorspace_fragment>
  }`
);


// --- Helper: Tree Shape ---
const getTreePosition = () => {
  const h = CONFIG.tree.height; const rBase = CONFIG.tree.radius;
  const y = (Math.random() * h) - (h / 2); const normalizedY = (y + (h/2)) / h;
  const currentRadius = rBase * (1 - normalizedY); const theta = Math.random() * Math.PI * 2;
  const r = Math.pow(Math.random(),.27) * currentRadius * (.94 + .085*Math.sin(2.5*y + Math.sin(theta*5)));
  return [r * Math.cos(theta), y, r * Math.sin(theta)];
};

// --- Component: Foliage ---
const Foliage = ({ state, quality }: { quality: Quality; state: 'CHAOS' | 'FORMED' }) => {
  const material = useMemo(() => new FoliageMaterial() as THREE.ShaderMaterial & {uSize:number; uTime:number; uProgress:number}, []);
  useLayoutEffect(() => () => material.dispose(), [material]);
  const { positions, targetPositions, randoms } = useMemo(() => {
    const count = quality.foliage;
    const positions = new Float32Array(count * 3); const targetPositions = new Float32Array(count * 3); const randoms = new Float32Array(count);
    const spherePoints = random.inSphere(new Float32Array(count * 3), { radius: 25 }) as Float32Array;
    for (let i = 0; i < count; i++) {
      positions[i*3] = spherePoints[i*3]; positions[i*3+1] = spherePoints[i*3+1]; positions[i*3+2] = spherePoints[i*3+2];
      const [tx, ty, tz] = getTreePosition();
      targetPositions[i*3] = tx; targetPositions[i*3+1] = ty; targetPositions[i*3+2] = tz;
      randoms[i] = Math.random();
    }
    return { positions, targetPositions, randoms };
  }, [quality]);
  useFrame((rootState, delta) => {
    if (material) {
      material.uSize = rootState.size.height * rootState.gl.getPixelRatio() * (quality.bloom ? 1.1 : 1.5);
      material.uTime = rootState.clock.elapsedTime;
      const targetProgress = state === 'FORMED' ? 1 : 0;
      material.uProgress = MathUtils.damp(material.uProgress, targetProgress, 1.5, delta);
    }
  });
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aTargetPos" args={[targetPositions, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
      <primitive object={material} attach="material" />
    </points>
  );
};

// --- Component: Christmas Elements ---
const ChristmasElements = ({ state, quality }: { quality: Quality; state: 'CHAOS' | 'FORMED' }) => {
  const count = quality.elements;
  const groupRef = useRef<THREE.Group>(null);

  const boxGeometry = useMemo(() => new THREE.BoxGeometry(0.8, 0.8, 0.8), []);
  const sphereGeometry = useMemo(() => new THREE.SphereGeometry(0.5, 16, 16), []);
  const caneGeometry = useMemo(() => new THREE.CylinderGeometry(0.15, 0.15, 1.2, 8), []);

  const data = useMemo(() => {
    return new Array(count).fill(0).map(() => {
      const chaosPos = new THREE.Vector3((Math.random()-0.5)*60, (Math.random()-0.5)*60, (Math.random()-0.5)*60);
      const h = CONFIG.tree.height;
      const y = (Math.random() * h) - (h / 2);
      const rBase = CONFIG.tree.radius;
      const currentRadius = (rBase * (1 - (y + (h/2)) / h)) * 0.95;
      const theta = Math.random() * Math.PI * 2;

      const targetPos = new THREE.Vector3(currentRadius * Math.cos(theta), y, currentRadius * Math.sin(theta));

      const type = Math.random() < .77 ? 1 : Math.random() < .65 ? 0 : 2;
      let color; let scale = 1;
      if (type === 0) { color = CONFIG.colors.giftColors[Math.floor(Math.random() * CONFIG.colors.giftColors.length)]; scale = 0.8 + Math.random() * 0.4; }
      else if (type === 1) { color = CONFIG.colors.giftColors[Math.floor(Math.random() * CONFIG.colors.giftColors.length)]; scale = 0.6 + Math.random() * 0.4; }
      else { color = Math.random() > 0.5 ? CONFIG.colors.red : CONFIG.colors.white; scale = 0.7 + Math.random() * 0.3; }

      const rotationSpeed = { x: (Math.random()-0.5)*2.0, y: (Math.random()-0.5)*2.0, z: (Math.random()-0.5)*2.0 };
      return { type, chaosPos, targetPos, color, scale, currentPos: chaosPos.clone(), chaosRotation: new THREE.Euler(Math.random()*Math.PI, Math.random()*Math.PI, Math.random()*Math.PI), rotationSpeed };
    });
  }, [count]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const isFormed = state === 'FORMED';
    groupRef.current.children.forEach((child, i) => {
      const mesh = child as THREE.Mesh;
      const objData = data[i];
      const target = isFormed ? objData.targetPos : objData.chaosPos;
      objData.currentPos.lerp(target, 1 - Math.exp(-delta * 2.5));
      mesh.position.copy(objData.currentPos);
      mesh.rotation.x += delta * objData.rotationSpeed.x; mesh.rotation.y += delta * objData.rotationSpeed.y; mesh.rotation.z += delta * objData.rotationSpeed.z;
    });
  });

  return (
    <group ref={groupRef}>
      {data.map((obj, i) => {
        let geometry; if (obj.type === 0) geometry = boxGeometry; else if (obj.type === 1) geometry = sphereGeometry; else geometry = caneGeometry;
        return ( <mesh key={i} scale={obj.scale*.86} geometry={geometry} rotation={obj.chaosRotation}>
          <meshStandardMaterial color={obj.color} roughness={0.19} metalness={0.25} emissive={obj.color} emissiveIntensity={0.2} />
        </mesh> )})}
    </group>
  );
};

// --- Component: Top Star (No Photo, Pure Gold 3D Star) ---
const TopStar = ({ state }: { state: 'CHAOS' | 'FORMED' }) => {
  const groupRef = useRef<THREE.Group>(null);

  const starShape = useMemo(() => {
    const shape = new THREE.Shape();
    const outerRadius = 1.3; const innerRadius = 0.7; const points = 5;
    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) shape.moveTo(0, radius);
      else shape.lineTo(radius*Math.cos(angle), radius*Math.sin(angle));
    }
    shape.closePath();
    return shape;
  }, []);

  const starGeometry = useMemo(() => {
    return new THREE.ExtrudeGeometry(starShape, {
      depth: 0.4, // 增加一点厚度
      bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 3,
    });
  }, [starShape]);

  // 纯金材质
  const goldMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: CONFIG.colors.gold,
    emissive: CONFIG.colors.gold,
    toneMapped: false, emissiveIntensity: 1.8, // 适中亮度，既发光又有质感
    roughness: 0.1,
    metalness: 1.0,
  }), []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(performance.now() * 0.0006) * 0.42;
      const targetScale = state === 'FORMED' ? 1 : 0;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), Math.min(1, delta * 3));
    }
  });

  return (
    <group ref={groupRef} position={[0, CONFIG.tree.height / 2 + 1.8, 0]}>
      <StarShine/>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.2}>
        <mesh geometry={starGeometry} material={goldMaterial} />
      </Float>
    </group>
  );
};

// Keep the initial framing clear of the title and the controls, even in narrow portrait.
function View({ reset, motion, sceneState, onSlow, onReady, quality, active }: SceneProps) {
  const orbit = useRef<ComponentRef<typeof OrbitControls>>(null)
  const { camera, size } = useThree()
  const frames = useRef({ elapsed: 0, count: 0, warmup: 2 })
  const busy = useRef(false)
  useLayoutEffect(() => {
    const controls = orbit.current
    if (!controls) return
    const aspect = size.width / size.height
    const sideways = size.height <= 540 && aspect > 1
    const top = document.querySelector('.greeting')?.getBoundingClientRect().bottom ?? 120
    const bottom = document.querySelector('footer')?.getBoundingClientRect().top ?? size.height - 110
    const maxHeight = Math.min(bottom - 27, size.height - top - 24) * 2 - size.height
    const fraction = sideways ? .81 : Math.min(.64, Math.max(.34, maxHeight / size.height))
    const dist = Math.max(26 / fraction, 23.5 / aspect) / (2 * Math.tan(Math.PI / 8))
    controls.minDistance = 12
    controls.maxDistance = Math.max(125, dist * 2)
    controls.enableDamping = false
    controls.update()
    controls.target.set(0, 1, 0)
    camera.position.set(0, 1 + dist * .085, dist)
    controls.update()
    controls.enableDamping = true
    controls.saveState()
    busy.current = false
  }, [size, camera, reset])
  useLayoutEffect(() => {
    frames.current = { elapsed: 0, count: 0, warmup: 2 }
  }, [quality, active])
  useLayoutEffect(() => {
    const id = requestAnimationFrame(onReady)
    return () => cancelAnimationFrame(id)
  }, [onReady])

  useFrame((_, delta) => {
    const dt = Math.min(.1, delta)
    const controls = orbit.current
    if (controls && !busy.current) {
      const { x, y } = motion.current
      controls.autoRotate = !x && !y && sceneState === 'FORMED'
      if (x) controls.setAzimuthalAngle(controls.getAzimuthalAngle() + x * dt)
      if (y) controls.setPolarAngle(controls.getPolarAngle() + y * dt)
    }
    const sample = frames.current
    if (sample.warmup > 0) { sample.warmup -= dt; return }
    sample.elapsed += Math.min(delta, .25)
    sample.count++
    if (sample.elapsed >= 4) {
      if (sample.count / sample.elapsed < 23) onSlow()
      frames.current = { elapsed: 0, count: 0, warmup: 1 }
    }
  })
  return <OrbitControls ref={orbit} enablePan={false} enableZoom autoRotateSpeed={.42}
    rotateSpeed={.58} dampingFactor={.12} minPolarAngle={.45} maxPolarAngle={Math.PI / 1.7}
    onStart={() => { busy.current = true }} onEnd={() => { busy.current = false }} />
}

const Effects = memo(function Effects() {
  return <EffectComposer frameBufferType={THREE.UnsignedByteType} multisampling={0}>
      <Bloom luminanceThreshold={.8} luminanceSmoothing={.2} intensity={1.2} radius={.5} mipmapBlur />
      <Vignette eskil={false} offset={.1} darkness={.7} />
    </EffectComposer>
})

export default function Scene(props: SceneProps) {
  const { quality, sceneState, active } = props
  return <Canvas camera={{ position: [0, 5, 55], fov: 45 }} frameloop={active ? 'always' : 'never'}
    dpr={[1, quality.dpr]} gl={{ alpha: true, antialias: false, toneMapping: THREE.ReinhardToneMapping }}>
    <View {...props} />
    <Stars radius={105} depth={56} count={quality.lights * 10} factor={5} saturation={0} fade speed={.45}/>
    <hemisphereLight intensity={1.5} color="#ffefdf" groundColor="#26746c"/>
    <directionalLight intensity={2.5} position={[6, 14, 10]} color="#ffdf98"/>
    <pointLight position={[-12, 5, -8]} intensity={420} color="#fff3bd" />
    <Foliage state={sceneState} quality={quality} />
    <PhotoOrnaments {...props} />
    <ChristmasElements quality={quality} state={sceneState} />
    <FairyLights quality={quality} state={sceneState} />
    <TopStar state={sceneState} />
    <Sparkles count={quality.lights*3} scale={[73, 54, 36]} size={7} speed={.35} opacity={.55} color={CONFIG.colors.silver} />
    {quality.bloom && <Effects/>}
  </Canvas>
}
