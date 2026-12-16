import * as T from 'three'
import { ball, disk, group } from '../../arcade/common'
import { littleRex } from '../friends'
import { captureDuration, captureTimes } from './clips.mjs'
import { star } from './festive'
import { sparkles } from './showtime'

const { sin, PI } = Math
const ease = T.MathUtils.smoothstep
const [throwAt, hit, land, click] = captureTimes
const home = new T.Vector3(0.2, 0.33, 0.22)
const rex = new T.Vector3(0.4, 0, 0.36)
const ground = new T.Vector3(0.33, 0.055, 0.33)
const r = 0.055

// The ball rests in the right mitten before the throw and after it hops back.
const held = (t: number) => (t < throwAt ? 1 : ease(t, click + 0.75, click + 1.1))
export const captureMoves = (t: number) => ({
  wind: sin(PI * ease(t, 1.25, throwAt + 0.1)),
  toss: sin(PI * ease(t, throwAt - 0.05, throwAt + 0.35)),
  watch: ease(t, throwAt + 0.2, hit) - ease(t, click + 0.6, click + 0.9),
  cheer: ease(t, click + 0.95, click + 1.25),
})

function ballPosition(out: T.Vector3, t: number) {
  const wind = captureMoves(t).wind
  if (t < throwAt) return out.copy(home).add({ x: 0.05 * wind, y: 0.08 * wind, z: -0.1 * wind })
  if (t < hit) {
    const f = ease(t, throwAt, hit)
    out.lerpVectors(home, rex, f)
    out.y += 0.22 * f + 0.25 * sin(PI * f)
    return out
  }
  if (t < land) {
    const f = ease(t, hit + 0.2, land)
    out.copy(rex).setY(0.22 + 0.04 * sin(PI * ease(t, hit, hit + 0.2)))
    out.lerp(ground, f)
    return out
  }
  const back = ease(t, click + 0.5, click + 1.1)
  out.lerpVectors(ground, home, back)
  out.y += 0.18 * sin(PI * back) + (0.03 + 0.06 * ease(t, click + 1.1, click + 1.4)) * held(t)
  return out
}

export function captureHand(out: T.Vector3, p: number, side: number) {
  if (side < 0) return 0
  const t = p * captureDuration
  ballPosition(out, t)
  out.y -= 0.05
  return held(t) * (ease(p, 0, 0.06) - ease(p, 0.94, 1))
}

export function captureBall(g: T.Group) {
  const pet = group(g)
  const animate = littleRex(pet)
  const capsule = group(g)
  const shell = (top: boolean) =>
    new T.Mesh(
      new T.SphereGeometry(r, 18, 8, 0, 2 * PI, top ? 0 : PI / 2, PI / 2),
      new T.MeshLambertMaterial({ color: top ? '#35cbff' : '#ffc536', side: T.DoubleSide }),
    )
  capsule.add(shell(false))
  const hinge = group(capsule, 0, 0, -r)
  const lid = shell(true)
  lid.position.z = r
  hinge.add(lid)
  disk(capsule, '#292342', 0, 0, 0, r * 1.02, r * 0.18)
  const latch = group(capsule, 0, 0, r * 1.02)
  disk(latch, '#fff8df', 0, 0, 0, r * 0.36, r * 0.12).rotation.x = PI / 2
  star(latch, 0, 0, r * 0.07, r * 0.28)
  const flash = ball(g, '#fff3aa', 0, 0, 0, 1)
  const sparkle = sparkles(g, 8)
  const spot = new T.Vector3()
  return (p: number) => {
    const t = p * captureDuration
    // Little Rex trots in, then shrinks into the open ball.
    const enter = ease(t, 0.2, 1.4)
    const stride = sin((PI * (t - 0.2)) / 0.29) * sin(PI * enter)
    const shrink = ease(t, hit + 0.05, hit + 0.4)
    pet.visible = shrink < 1
    pet.scale.setScalar(0.7 * ease(t, 0.15, 0.5) * (1 - shrink))
    pet.position.set(rex.x + 0.28 * (1 - enter), 0.02 * Math.abs(stride) + 0.2 * shrink, rex.z - 0.25 * (1 - enter))
    pet.rotation.set(0, -1.6 + 0.9 * enter + 0.3 * sin(t * 3) * ease(t, 1.4, 1.8), 0)
    animate(t, stride)
    ballPosition(capsule.position, t)
    const spin = ease(t, throwAt, hit)
    const wobble =
      0.4 * [3.3, 3.9, 4.5].reduce((sum, at) => sum + sin(PI * ease(t, at - 0.2, at + 0.2)) * sin(4 * PI * ease(t, at - 0.2, at + 0.2)), 0)
    capsule.rotation.set(-6 * PI * spin * (1 - ease(t, hit - 0.1, hit)), -0.6, wobble)
    hinge.rotation.x = -1.3 * (ease(t, hit - 0.05, hit + 0.1) - ease(t, hit + 0.35, hit + 0.5))
    const glow = sin(PI * ease(t, hit, hit + 0.45))
    flash.visible = glow > 0.01
    flash.position.copy(capsule.position)
    flash.scale.setScalar(0.15 * glow)
    latch.scale.setScalar(1 + 0.4 * sin(PI * ease(t, click, click + 0.25)))
    spot.copy(capsule.position)
    sparkle((t - click) / 0.9, spot.x, spot.y + 0.04, spot.z, 0.16)
  }
}
