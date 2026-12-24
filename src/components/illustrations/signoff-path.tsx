import { type DrawGroup, Drawing, Label } from './frame'
import { type Pt, type Space, C, M, chevron, roundRect, space, spread } from './geometry'
import type { IllustrationProps } from './types'

export type SignoffPathProps = IllustrationProps & {
  /** Five roles, top to bottom: analysis, UX, the approver, then the two after sign-off. */
  lanes?: readonly string[]
  labels?: { before: string; after: string; again: string; joint: string }
}

const H = space(960, 456)
const V = space(360, 808)
const R = 7

type Copy = { lanes: readonly string[]; before: string; after: string; again: string; joint: string }
type Panel = { x: number; w: number; top: number; pitch: number; from: number }

/** Before: the lane of each step. The fourth step goes back to the first lane. */
const steps = [0, 1, 2, 0, 3, 4]
const laneY = (p: Panel, lane: number) => p.top + p.pitch * (lane + 0.5)

function link(a: Pt, b: Pt): string {
  const [from, to]: Pt[] = [
    [a[0] + R + 3, a[1]],
    [b[0] - R - 4, b[1]],
  ]
  const mid = (from[0] + to[0]) / 2
  return M(from) + C([mid, from[1]], [mid, to[1]], to)
}

const Node = ({ at, tint }: { at: Pt; tint?: boolean }) => (
  <>
    {tint && <circle cx={at[0]} cy={at[1]} r={R} data-draw-fill="" />}
    <circle cx={at[0]} cy={at[1]} r={R} pathLength="1" data-draw="" />
  </>
)

const Link = ({ from, to, faint }: { from: Pt; to: Pt; faint?: boolean }) => (
  <>
    <path d={link(from, to)} className={faint ? 'il-faint' : undefined} pathLength="1" data-draw="" />
    <path
      d={chevron([to[0] - R - 4, to[1]], 0, 6)}
      className={faint ? 'il-faint' : undefined}
      pathLength="1"
      data-draw=""
    />
  </>
)

/** Lane rules, lane names and the panel's title. */
function base(s: Space, p: Panel, c: Copy, title: string): DrawGroup {
  return {
    plate: spread(0, 5, 6).map((i) => (
      <path
        key={i}
        d={`M${p.x} ${p.top + p.pitch * i}H${p.x + p.w}`}
        className="il-faint"
        pathLength="1"
        data-draw=""
      />
    )),
    pins: (
      <>
        <Label s={s} at={[p.x, p.top]} dy={-28} text={title} cat tone="muted" />
        {c.lanes.map((lane, i) => (
          <Label key={i} s={s} at={[p.x, laneY(p, i)]} valign="middle" tone="muted" wrap={13} text={lane} />
        ))}
      </>
    ),
  }
}

function before(s: Space, p: Panel, c: Copy): DrawGroup {
  const xs = spread(p.from, p.x + p.w - 14, steps.length)
  const at = steps.map((lane, i): Pt => [xs[i], laneY(p, lane)])
  return {
    plate: (
      <>
        {at.slice(1).map((to, i) => (
          <Link key={i} from={at[i]} to={to} faint={i !== 2} />
        ))}
        {at.map((pt, i) => (
          <Node key={i} at={pt} tint={i === 3} />
        ))}
      </>
    ),
    pins: <Label s={s} at={[xs[3], p.top]} dy={-8} anchor="middle" text={c.again} />,
  }
}

function after(s: Space, p: Panel, c: Copy): DrawGroup {
  const xs = spread(p.from, p.x + p.w - 14, 5)
  const joint = [0, 1, 2].map((lane): Pt => [xs[2], laneY(p, lane)])
  const [a, b, po, test]: Pt[] = [
    [xs[0], laneY(p, 0)],
    [xs[1], laneY(p, 1)],
    [xs[3], laneY(p, 3)],
    [xs[4], laneY(p, 4)],
  ]
  const pad = R + 8
  const box = roundRect(xs[2] - pad, joint[0][1] - pad, pad * 2, joint[2][1] - joint[0][1] + pad * 2, 8)
  return {
    plate: (
      <>
        <Link from={a} to={b} faint />
        <Link from={b} to={[xs[2] - pad + R, b[1]]} faint />
        <Link from={[xs[2] + pad - R, joint[2][1]]} to={po} faint />
        <Link from={po} to={test} faint />
        <path d={box} data-draw-fill="" />
        <path d={box} pathLength="1" data-draw="" />
        {[a, b, ...joint, po, test].map((pt, i) => (
          <Node key={i} at={pt} />
        ))}
      </>
    ),
    pins: <Label s={s} at={[xs[2], p.top]} dy={-8} anchor="middle" text={c.joint} />,
  }
}

function draw(s: Space, key: 'h' | 'v', c: Copy): DrawGroup[] {
  const panels: Panel[] =
    key === 'h'
      ? [
          { x: 24, w: 424, top: 80, pitch: 70, from: 212 },
          { x: 512, w: 424, top: 80, pitch: 70, from: 700 },
        ]
      : [
          { x: 0, w: 360, top: 64, pitch: 62, from: 164 },
          { x: 0, w: 360, top: 484, pitch: 62, from: 164 },
        ]
  const [one, two] = panels
  return [base(s, one, c, c.before), before(s, one, c), base(s, two, c, c.after), after(s, two, c)]
}

/**
 * The way of one decision through five roles, as swim lanes. Before: it goes back to the first
 * role for a second round after the approver. After: the first three roles sign off together (one
 * card across their lanes) and the second round is gone. Horizontal 960×456; vertical 360×808
 * below 640 px and in a narrow column. Groups: 1 lanes, 2 before, 3 lanes, 4 after.
 */
export function SignoffPath({
  lanes = ['Analysis', 'UX', 'Approval', 'Product owner', 'Testing'],
  labels,
  title = 'The way of a decision, before and after',
  description,
  ...props
}: SignoffPathProps) {
  const c: Copy = {
    lanes,
    before: labels?.before ?? 'Before',
    after: labels?.after ?? 'After',
    again: labels?.again ?? 'Second round',
    joint: labels?.joint ?? 'Joint sign-off',
  }
  const desc =
    description ??
    `Before: a decision goes through ${lanes.slice(0, 3).join(', ')} and back to ${lanes[0]}, then on to ${lanes.slice(3).join(' and ')}. After: ${lanes.slice(0, 3).join(', ')} sign off together, without a second round.`
  return (
    <Drawing
      slug="signoff-path"
      title={title}
      desc={desc}
      {...props}
      h={[H, (s, k) => draw(s, k, c)]}
      v={[V, (s, k) => draw(s, k, c)]}
    />
  )
}
