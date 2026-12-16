import * as T from 'three'
import { bake, ball, box, group } from '../../arcade/common'
import { tickleDuration, tickleTimes } from './clips.mjs'

const { sin, cos, PI } = Math
const ease = T.MathUtils.smoothstep
const [arrive, tummy, armpit, leave] = tickleTimes

// How hard the performer is giggling: a few small twitches on the tummy, then
// helpless laughter under the arm until the feather floats away.
export function giggle(t: number) {
  return 0.55 * (ease(t, arrive, tummy) - ease(t, armpit, armpit + 0.3)) + ease(t, armpit, armpit + 0.3) - ease(t, leave, leave + 0.6)
}

export function feather(g: T.Group) {
  const plume = group(g)
  box(plume, '#c58a3d', 0, -0.13, 0, 0.008, 0.11, 0.008)
  for (let i = 0; i < 9; i++) {
    const u = i / 8
    const width = 0.022 + 0.03 * sin(PI * (0.15 + 0.8 * u))
    const colour = i % 3 === 2 ? '#ffd6ec' : i % 2 ? '#ff8fc8' : '#ff5fae'
    for (const s of [-1, 1])
      ball(plume, colour, s * width * 0.6, -0.07 + 0.2 * u, 0, width, 0.016, 0.006).rotation.z = s * 0.5
  }
  ball(plume, '#ffd6ec', 0, 0.14, 0, 0.018, 0.03, 0.006)
  bake(plume)
  return (p: number) => {
    const t = p * tickleDuration
    const fly = ease(t, 0, arrive)
    const away = ease(t, leave, tickleDuration)
    const under = ease(t, armpit - 0.25, armpit)
    const flutter = t > arrive && t < leave ? sin(t * 2 * PI * 7) : 0
    // Drift in from the side, swish across the tummy, then tuck under the arm.
    const x = (0.62 - 0.52 * fly) * (1 - under) + 0.16 * under + 0.03 * flutter + 0.7 * away
    const y = 0.42 - 0.18 * fly + 0.12 * under + 0.06 * sin(t * 2) * (1 - fly) + 0.5 * away
    const z = 0.32 - 0.06 * fly + 0.02 * cos(t * 9)
    plume.position.set(x, y, z)
    plume.rotation.set(0.2 * flutter, 0, 0.9 - 0.4 * fly + 0.5 * flutter + 1.6 * under - 1.2 * away)
  }
}
