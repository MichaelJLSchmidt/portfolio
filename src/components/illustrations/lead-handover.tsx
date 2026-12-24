import { type DrawGroup, Drawing, Label } from './frame'
import { type Pt, type Space, monotone, space, spread } from './geometry'
import type { IllustrationProps } from './types'

export type LeadHandoverProps = IllustrationProps & {
  /** The steps of the handover, in order. */
  steps?: readonly string[]
  labels?: { from: string; to: string }
}

const H = space(960, 440)
const V = space(360, 620)
/** The curve's shape: slow start, quick middle, slow end. A principle, not data. */
const ease = [0, 0.04, 0.2, 0.5, 0.8, 0.96, 1]

type Copy = { steps: readonly string[]; from: string; to: string }

function horizontal(s: Space, c: Copy): DrawGroup[] {
  const [x0, x1, top, low, base] = [40, 920, 72, 264, 344]
  const xs = spread(x0, x1, ease.length)
  const line = (up: boolean) =>
    xs.map((x, i): Pt => [x, up ? low - (low - top) * ease[i] : top + (low - top) * ease[i]])
  const slot = (x1 - x0) / c.steps.length
  const ticks = c.steps.map((_, i) => x0 + slot * i)
  return [
    {
      plate: (
        <>
          <path d={`M${x0} ${base}H${x1}`} className="il-faint" pathLength="1" data-draw="" />
          {ticks.map((x, i) => (
            <path key={i} d={`M${x} ${base - 6}V${base + 6}`} pathLength="1" data-draw="" />
          ))}
        </>
      ),
      pins: c.steps.map((step, i) => (
        <Label key={i} s={s} at={[ticks[i], base]} dy={16} valign="top" tone="muted" wrap={12} text={step} />
      )),
    },
    {
      plate: <path d={monotone(line(false))} className="il-faint" pathLength="1" data-draw="" />,
      pins: (
        <>
          <Label s={s} at={[x0, top]} dy={-14} tone="muted" text={c.from} />
          <Label s={s} at={[x1, low]} dy={14} anchor="end" valign="top" tone="muted" text={c.from} />
        </>
      ),
    },
    {
      plate: <path d={monotone(line(true))} pathLength="1" data-draw="" />,
      pins: (
        <>
          <Label s={s} at={[x0, low]} dy={14} valign="top" text={c.to} />
          <Label s={s} at={[x1, top]} dy={-14} anchor="end" text={c.to} />
        </>
      ),
    },
    { plate: <Cross at={[(x0 + x1) / 2, (top + low) / 2]} /> },
  ]
}

const Cross = ({ at }: { at: Pt }) => (
  <>
    <circle cx={at[0]} cy={at[1]} r={8} data-draw-fill="" />
    <circle cx={at[0]} cy={at[1]} r={8} pathLength="1" data-draw="" />
  </>
)

function vertical(s: Space, c: Copy): DrawGroup[] {
  const [left, right, y0, y1, axis] = [204, 344, 48, 572, 152]
  const ys = spread(y0, y1, ease.length)
  const line = (up: boolean) =>
    ys.map((y, i): Pt => [up ? left + (right - left) * ease[i] : right - (right - left) * ease[i], y])
  const slot = (y1 - y0) / c.steps.length
  const ticks = c.steps.map((_, i) => y0 + slot * (i + 0.5))
  return [
    {
      plate: (
        <>
          <path d={`M${axis} ${y0}V${y1}`} className="il-faint" pathLength="1" data-draw="" />
          {ticks.map((y, i) => (
            <path key={i} d={`M${axis - 6} ${y}H${axis + 6}`} pathLength="1" data-draw="" />
          ))}
        </>
      ),
      pins: c.steps.map((step, i) => (
        <Label key={i} s={s} at={[0, ticks[i]]} valign="middle" tone="muted" wrap={13} text={step} />
      )),
    },
    {
      plate: <path d={monotone(line(false), 1)} className="il-faint" pathLength="1" data-draw="" />,
      pins: <Label s={s} at={[right, y0]} dy={-16} anchor="end" tone="muted" text={c.from} />,
    },
    {
      plate: <path d={monotone(line(true), 1)} pathLength="1" data-draw="" />,
      pins: <Label s={s} at={[right, y1]} dy={16} anchor="end" valign="top" text={c.to} />,
    },
    { plate: <Cross at={[(left + right) / 2, (y0 + y1) / 2]} /> },
  ]
}

/**
 * Handing over a lead: two lines over time that cross, one stepping back while the other takes
 * over, above the steps of the handover. A principle without values. Horizontal 960×440 (time
 * across); vertical 360×620 below 640 px (time down). Groups: 1 steps, 2 the first lead, 3 the
 * next lead, 4 the crossing.
 */
export function LeadHandover({
  steps = ['Take along', 'Hand over tasks', 'Review results', 'Let them present', 'Support'],
  labels,
  title = 'Handing over the lead',
  description,
  ...props
}: LeadHandoverProps) {
  const c: Copy = { steps, from: labels?.from ?? 'Lead', to: labels?.to ?? 'Next lead' }
  const desc =
    description ??
    `Two lines over time that cross: ${c.from} steps back, ${c.to} takes over. Steps: ${steps.join(', ')}.`
  return (
    <Drawing
      slug="lead-handover"
      title={title}
      desc={desc}
      {...props}
      h={[H, (s) => horizontal(s, c)]}
      v={[V, (s) => vertical(s, c)]}
    />
  )
}
