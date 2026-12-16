import * as T from 'three'
import { bake, ball, box, cone, disk, group } from '../../arcade/common'
import { fishingDuration, fishingTimes } from './clips.mjs'

const { sin, cos, PI } = Math
const ease = T.MathUtils.smoothstep
const [cast, splash, bite, landed] = fishingTimes
// Where the mittens hold the rod and where the bobber lands, in stage space.
const handle = new T.Vector3(0.11, 0.25, 0.25)
const pond = new T.Vector3(0.26, 0.012, 0.56)
const rodLength = 0.56
const up = new T.Vector3(0, 1, 0)

// Wind back, whip forward, wait, yank on the bite, reel, then hold it up.
export function rodPitch(t: number) {
  const nibble = 0.08 * (ease(t, 2.55, 2.62) - ease(t, 2.62, 2.75) + ease(t, 2.95, 3.02) - ease(t, 3.02, 3.15))
  return (
    0.75 -
    1.25 * ease(t, 0.3, 0.85) +
    1.45 * ease(t, 0.85, cast + 0.18) -
    0.85 * ease(t, bite, bite + 0.28) -
    0.45 * ease(t, landed, landed + 0.4) +
    nibble +
    0.05 * sin(t * 25) * (ease(t, bite, bite + 0.1) - ease(t, landed - 0.2, landed))
  )
}

export function rodTip(out: T.Vector3, t: number) {
  const a = rodPitch(t)
  return out.set(0, cos(a), sin(a)).multiplyScalar(rodLength).add(handle)
}

// Both mittens hold the handle. The right one winds the reel while landing the fish.
export function rodHand(out: T.Vector3, p: number, side: number) {
  const t = p * fishingDuration
  const a = rodPitch(t)
  out.set(0, cos(a), sin(a)).multiplyScalar(side > 0 ? 0.02 : -0.09).add(handle)
  if (side > 0) {
    const wind = ease(t, bite + 0.2, bite + 0.4) - ease(t, landed - 0.2, landed)
    out.x += 0.05 + 0.025 * wind * cos(t * 14)
    out.y += 0.025 * wind * sin(t * 14)
  }
  return ease(p, 0, 0.06) - ease(p, 0.92, 1)
}

// How hard the performer leans back against the fish.
export const tug = (t: number) => ease(t, bite, bite + 0.25) - ease(t, landed - 0.2, landed)
export const proud = (t: number) => ease(t, landed, landed + 0.3)

function goldfish(g: T.Group) {
  const fish = group(g)
  ball(fish, '#ff8a1f', 0, 0, 0, 0.034, 0.075, 0.026)
  ball(fish, '#ffd27a', 0, 0.005, 0.014, 0.02, 0.05, 0.014)
  cone(fish, '#ff6a1a', 0, 0.09, 0, 0.035, 0.045, 0.012).rotation.z = PI
  for (const s of [-1, 1]) {
    ball(fish, '#fffaf0', s * 0.02, -0.04, 0.012, 0.011)
    ball(fish, '#292342', s * 0.024, -0.042, 0.018, 0.006)
  }
  ball(fish, '#c43d18', 0, -0.074, 0.004, 0.01, 0.006, 0.008)
  return bake(fish)
}

export function fishingSet(g: T.Group) {
  const rod = group(g)
  box(rod, '#7a4a25', 0, 0.02, 0, 0.022, 0.16, 0.022)
  box(rod, '#3a7be0', 0, rodLength / 2, 0, 0.012, rodLength, 0.012)
  disk(rod, '#d9dde8', 0.022, 0.04, 0, 0.03, 0.02).rotation.z = PI / 2
  ball(rod, '#ffc536', 0, rodLength, 0, 0.012)
  bake(rod)
  rod.position.copy(handle)
  const water = group(g)
  disk(water, '#2f9be8', 0, 0, 0, 0.21, 0.012)
  disk(water, '#7fd4ff', 0, 0.002, 0, 0.15, 0.012)
  bake(water)
  water.position.set(pond.x, 0.004, pond.z)
  const ripple = group(g)
  const ring = new T.Mesh(new T.TorusGeometry(1, 0.08, 5, 20), new T.MeshLambertMaterial({ color: '#e6f8ff' }))
  ring.rotation.x = PI / 2
  ripple.add(ring)
  const bobber = group(g)
  ball(bobber, '#fa3549', 0, 0.008, 0, 0.022)
  ball(bobber, '#fff8df', 0, -0.008, 0, 0.021)
  bake(bobber)
  const fish = goldfish(g)
  const line = box(g, '#f4f4f4', 0, 0, 0, 0.003, 1, 0.003)
  const tip = new T.Vector3(),
    end = new T.Vector3(),
    dir = new T.Vector3()
  return (p: number) => {
    const t = p * fishingDuration
    const a = rodPitch(t)
    rod.rotation.x = a
    rodTip(tip, t)
    const hooked = t >= bite
    fish.visible = hooked
    if (t < cast) end.copy(tip).y -= 0.12
    else if (t < splash) {
      const f = ease(t, cast, splash)
      end.lerpVectors(rodTip(end, cast).setY(end.y - 0.12), pond, f)
      end.y += 0.35 * sin(PI * f)
    } else if (!hooked) {
      end.copy(pond)
      end.y += 0.006 * sin(t * 6) - 0.02 * (ease(t, 2.55, 2.62) - ease(t, 2.62, 2.75) + ease(t, 2.95, 3.02) - ease(t, 3.02, 3.15))
    } else {
      const f = ease(t, bite + 0.25, landed)
      const hang = dir.copy(tip).setY(tip.y - 0.15)
      end.lerpVectors(pond, hang, f)
      end.y += 0.12 * sin(PI * f) + 0.02 * (1 - f) * sin(t * 30)
      const flop = 1 - 0.6 * proud(t)
      fish.position.copy(end).y -= 0.08
      fish.rotation.set(0.3 * sin(t * 17) * flop, 0.4 * sin(t * 5), 0.5 * sin(t * 11) * flop)
      fish.scale.setScalar(ease(t, bite, bite + 0.15))
    }
    bobber.position.copy(end)
    bobber.visible = !hooked || t < bite + 0.4
    if (hooked) bobber.position.y += 0.06 * ease(t, bite, bite + 0.3)
    // Stretch a thin box from the rod tip to the bobber.
    dir.subVectors(end, tip)
    const length = dir.length()
    line.position.copy(tip).addScaledVector(dir, 0.5)
    line.quaternion.setFromUnitVectors(up, dir.normalize())
    line.scale.set(0.003, length, 0.003)
    // A ripple spreads where the bobber lands and where the fish jumps out.
    const age = t < bite ? t - splash : t - bite
    ripple.visible = age > 0 && age < 0.9
    ripple.position.set(pond.x, 0.02, pond.z)
    ripple.scale.setScalar(0.02 + 0.18 * ease(age, 0, 0.9))
  }
}
