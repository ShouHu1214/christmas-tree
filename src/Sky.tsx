import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { randomSeries } from './layout'
import { levels, type Background, type Quality } from './settings'

// Screen coordinates keep distant lights behind the scene even when orbiting
// or zooming. Leave dark space for the greeting and the mobile toolbar.
const sky = `
  uniform float time, dpr;
  uniform vec2 viewportSize;
  float visibility(vec2 p) {
    if (viewportSize.y <= 540. && viewportSize.x > viewportSize.y) {
      float left = smoothstep(.14, .39, p.x);
      return (.07 + .93 * max(left, smoothstep(.4, .62, p.y)))
        * (1. - .75 * smoothstep(.8, .98, p.x));
    }
    return (.15 + .85 * smoothstep(.17, .31, p.y)) * (1. - .8 * smoothstep(.78, .95, p.y));
  }
  vec4 projectSky(vec2 p) {
    return vec4(p.x * 2. - 1., 1. - p.y * 2., .99999, 1.);
  }
`

// Bend a narrow strip into folds. High-frequency light shafts are interpolated
// across the strip, keeping the per-pixel work independent of the number of rays.
const curtain = sky + `
  varying vec4 light;
  void main() {
    float t = time * .19;
    float x = uv.x * 1.2 - .1;
    float wide = smoothstep(.5, 1.9, viewportSize.x / viewportSize.y);
    float a = x * 7. + .45 * sin(t) + .36 * sin(x * 9. - t);
    float bend = .049 * sin(a * 2. + t * .61) + .022 * sin(4. * a - .78 * t);
    float edge = .442 + (.6 + .4 * wide) * (bend - .105 * cos(a + 1.24));
    // Concentrate rows around the bright lower rim.
    float d = uv.y - .33333333;
    float y = d * abs(d) * 1.8;
    float height = .38 + .086 * cos(2. * a + t);
    vec2 p = vec2(x + y * (.5 - x) * .24, edge - y * height);
    float ray = .64 + .19 * sin(a * 17. + t * 4.) + .12 * sin(317. * x + 4. * a - t * 3.)
      + .05 * cos(479. * x + t);
    float core = exp(-abs(y) * (y < 0. ? 24. : 9.));
    float veil = smoothstep(-.2, .05, y) * (1. - smoothstep(.04, .8, y));
    float strength = (.40 * core + .69 * veil * ray) * (.62 + .27 * cos(a * 1.7 - t));
    vec3 mint = mix(vec3(.09,1.,.67), vec3(.09,.72,1.), .5 + .46 * sin(a + t));
    vec3 color = mix(mint, vec3(.56,.36,1.), smoothstep(.12, .66, y + .16 * sin(2. * a)));
    light = vec4(color, strength * visibility(p));
    gl_Position = projectSky(p);
  }
`

const particles = sky + `
  uniform bool snow, stars;
  varying vec3 tint;
  varying float opacity, kind;
  varying vec2 rotation;
  void main() {
    vec2 p = position.xy;
    float s = position.z;
    float phase = p.x * 71. + p.y * 18.;
    float pulse = .5 + .5 * sin(phase + time * (.55 + s));
    float size = 1.6 + 2.8 * s;
    kind = 0.;
    rotation = vec2(1., 0.);
    opacity = (.24 + .68 * pulse) * (.28 + .72 * s);
    tint = mix(vec3(.58,.78,1.), vec3(1.,.89,.71), s);
    if (snow) {
      float depth = s * s;
      p.y = fract(p.y + time * (13. + 49. * depth) / viewportSize.y) * 1.08 - .04;
      p.x = fract(p.x + (18. + depth * 21.) * sin(phase + time * .57) / viewportSize.x) * 1.08 - .04;
      size = 2. + depth * 6.;
      opacity = (.29 + depth * .46) * (.75 + pulse * .25);
      tint = vec3(.83,.94,1.);
      if (s > .969) {
        kind = 1.;
        size = 11. + 12. * fract(phase);
        float a = time * (.42 + .25 * sin(phase)) + phase;
        rotation = vec2(cos(a), sin(a));
        opacity *= .76;
      }
    } else if (stars && s < 0.) {
      // A short, tapered trail made from points in this same draw call.
      float tail = -s;
      float cycle = (time + 6.) / 11.;
      float progress = fract(cycle) * 9. - tail * .29;
      float start = fract(floor(cycle) * .618);
      vec2 path = vec2(-.53, .25 * min(1.8, viewportSize.x / viewportSize.y));
      p = vec2(.55 + .45 * start, .19 + .28 * start) + path * progress;
      size = mix(4.6, 1., tail);
      opacity = smoothstep(0., .17, progress) * (1. - smoothstep(.65, 1., progress))
        * (1. - tail);
      if (opacity <= 0.) p = vec2(-2.);
    } else if (stars && s > .95) {
      kind = 2.;
      size = 10. + pulse * 9.;
      tint = mix(vec3(.61,.81,1.), vec3(1.,.88,.64), step(.98, s));
    }
    opacity *= visibility(p);
    gl_Position = projectSky(p);
    gl_PointSize = size * dpr;
  }
`

const sparkle = `
  varying vec3 tint;
  varying float opacity, kind;
  varying vec2 rotation;
  void main() {
    vec2 q = 2. * gl_PointCoord - 1.;
    float r = length(q);
    float fade = max(0., 1. - r);
    float a = fade * fade;
    if (kind == 1.) {
      // Fold six radial sectors onto one branch of the snow crystal.
      vec2 p = abs(mat2(rotation.x, rotation.y, -rotation.y, rotation.x) * q);
      if (p.x > .57735 * p.y)
        p = abs(vec2(.5*p.x - .866025*p.y, .866025*p.x + .5*p.y));
      float twig = abs(p.y - .47 - p.x) * .707 + max(0., p.x - .24);
      float line = 1. - smoothstep(.014, .102, min(p.x, twig));
      a = line * (1. - smoothstep(.82, .98, r)) + .22 * a;
    } else if (kind == 2.) {
      float ray = 1. - smoothstep(.0, .098, min(abs(q.x), abs(q.y)));
      a = .32 * a + fade * ray + 1. - smoothstep(.02, .22, r);
    }
    gl_FragColor = vec4(tint, min(1., opacity * a));
  }
`

export function Sky({background, quality}: {background: Background; quality: Quality}) {
  const snow = background === 'snow', stars = background === 'stars'
  const count = quality.lights * (snow ? 2 : 1)
  // Reuse one GPU buffer across all densities and backgrounds. Only the
  // starry sky includes the shooting star at the front of the buffer.
  const trail = 96
  const seeds = useMemo(() => {
    const rand = randomSeries(807)
    const positions = new Float32Array((levels.high.lights * 2 + trail) * 3)
    for (let i = 0; i < trail; i++) positions[i * 3 + 2] = -(i + 1) / trail
    for (let i = trail * 3; i < positions.length; i++) positions[i] = rand()
    return positions
  }, [])
  const uniforms = useMemo(() => ({
    snow: {value:false}, stars: {value:false}, time: {value:0}, dpr: {value:1},
    viewportSize: {value:new THREE.Vector2()},
  }), [])
  const reduced = useMemo(() => matchMedia('(prefers-reduced-motion: reduce)'), [])
  useFrame(({clock, gl, size}) => {
    uniforms.snow.value = snow
    uniforms.stars.value = stars
    uniforms.time.value = reduced.matches ? 0 : clock.elapsedTime
    uniforms.dpr.value = gl.getPixelRatio()
    uniforms.viewportSize.value.set(size.width, size.height)
  })
  return <>
    {background === 'aurora' && <mesh frustumCulled={false} renderOrder={-2}>
      <planeGeometry args={[1, 1, Math.round(quality.lights * .68), 9]}/>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms} vertexShader={curtain}
        fragmentShader="varying vec4 light; void main(){ gl_FragColor = light; }"/>
    </mesh>}
    <points frustumCulled={false} renderOrder={-1}>
      <bufferGeometry drawRange={{start: stars ? 0 : trail, count: stars ? count + trail : count}}>
        <bufferAttribute attach="attributes-position" args={[seeds,3]}/>
      </bufferGeometry>
      <shaderMaterial transparent depthWrite={false} uniforms={uniforms} vertexShader={particles}
        fragmentShader={sparkle} blending={THREE.AdditiveBlending}/>
    </points>
  </>
}
