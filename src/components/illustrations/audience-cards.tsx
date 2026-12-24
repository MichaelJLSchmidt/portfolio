import { type DrawGroup, Drawing, Label } from './frame'
import { type Pt, type Space, C, L, M, roundRect, space, spread } from './geometry'
import type { IllustrationProps } from './types'

export type AudienceCardsProps = IllustrationProps & {
  /** Six groups, each with one line on its situation; the first three sit left, the others right. */
  groups?: readonly { name: string; note: string }[]
  /** What they all use (the form in the middle). */
  shared?: string
}

const H = space(960, 464)
const V = space(360, 720)

type Copy = { groups: readonly { name: string; note: string }[]; shared: string }

/** The shared form: a page with rows of fields. */
function Form({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const rows = spread(y + h * 0.2, y + h * 0.82, 5)
  return (
    <>
      <path d={roundRect(x, y, w, h, 8)} data-draw-fill="" />
      <path d={roundRect(x, y, w, h, 8)} pathLength="1" data-draw="" />
      {rows.map((ry, i) => (
        <path
          key={i}
          d={`M${x + w * 0.16} ${ry}H${x + w * (i ? 0.84 : 0.56)}`}
          className={i ? 'il-faint' : undefined}
          pathLength="1"
          data-draw=""
        />
      ))}
    </>
  )
}

function Cards({
  s,
  at,
  w,
  h,
  c,
  wrap,
  inset,
}: {
  s: Space
  at: Pt[]
  w: number
  h: number
  c: Copy
  wrap: number
  inset: number
}) {
  return {
    plate: at.map(([x, y], i) => <path key={i} d={roundRect(x, y, w, h, 8)} pathLength="1" data-draw="" />),
    pins: at.map(([x, y], i) => (
      <g key={i}>
        <Label s={s} at={[x, y]} dx={inset} dy={12} valign="top" wrap={wrap} text={c.groups[i].name} />
        <Label
          s={s}
          at={[x, y + h]}
          dx={inset}
          dy={-12}
          valign="bottom"
          tone="muted"
          wrap={wrap}
          text={c.groups[i].note}
        />
      </g>
    )),
  }
}

function horizontal(s: Space, c: Copy): DrawGroup[] {
  const [w, h] = [312, 120]
  const ys = [24, 172, 320]
  const at: Pt[] = c.groups.map((_, i) => [i < 3 ? 24 : 624, ys[i % 3]])
  const form = { x: 416, y: 140, w: 128, h: 184 }
  const cards = Cards({ s, at, w, h, c, wrap: 20, inset: 12 })
  return [
    { plate: cards.plate, pins: cards.pins },
    {
      plate: at.map(([x, y], i) => {
        const left = i < 3
        const from: Pt = [left ? x + w : x, y + h / 2]
        const to: Pt = [left ? form.x : form.x + form.w, form.y + form.h * (0.3 + 0.2 * (i % 3))]
        const mid = (from[0] + to[0]) / 2
        return <path key={i} d={M(from) + C([mid, from[1]], [mid, to[1]], to)} pathLength="1" data-draw="" />
      }),
    },
    {
      plate: <Form {...form} />,
      pins: (
        <Label
          s={s}
          at={[form.x + form.w / 2, form.y + form.h]}
          dy={12}
          anchor="middle"
          valign="top"
          cat
          wrap={12}
          text={c.shared}
        />
      ),
    },
  ]
}

function vertical(s: Space, c: Copy): DrawGroup[] {
  const [w, h] = [168, 152]
  const ys = [4, 168, 332]
  const at: Pt[] = c.groups.map((_, i) => [i % 2 ? 192 : 0, ys[Math.floor(i / 2)]])
  const form = { x: 124, y: 536, w: 112, h: 140 }
  const cards = Cards({ s, at, w, h, c, wrap: 14, inset: 8 })
  return [
    { plate: cards.plate, pins: cards.pins },
    {
      plate: (
        <>
          <path d={M([180, ys[0] + h / 2]) + L([180, form.y])} pathLength="1" data-draw="" />
          {at.map(([x, y], i) => (
            <path key={i} d={M([i % 2 ? x : x + w, y + h / 2]) + L([180, y + h / 2])} pathLength="1" data-draw="" />
          ))}
        </>
      ),
    },
    {
      plate: <Form {...form} />,
      pins: <Label s={s} at={[180, form.y + form.h]} dy={12} anchor="middle" valign="top" cat text={c.shared} />,
    },
  ]
}

/**
 * Six audiences as cards, all leading to one shared form. Equal cards: the drawing says nothing
 * about group sizes. Horizontal 960×464 (three cards, form, three cards); vertical 360×720 below
 * 640 px (two columns above the form). Groups: 1 cards, 2 links, 3 the form.
 */
export function AudienceCards({
  groups = [
    { name: 'Students', note: 'Short form, no routine' },
    { name: 'Singles', note: 'Simple situation' },
    { name: 'Families', note: 'More to declare' },
    { name: 'Retirees', note: 'Less digital practice' },
    { name: 'Self-employed', note: 'Own business' },
    { name: 'Professionals', note: 'Know it by heart, want speed' },
  ],
  shared = 'One form',
  title = 'Six audiences, one form',
  description,
  ...props
}: AudienceCardsProps) {
  const c: Copy = { groups: groups.slice(0, 6), shared }
  const desc = description ?? `${c.groups.map((g) => `${g.name}: ${g.note}`).join('. ')}. All of them use: ${shared}.`
  return (
    <Drawing
      slug="audience-cards"
      title={title}
      desc={desc}
      {...props}
      h={[H, (s) => horizontal(s, c)]}
      v={[V, (s) => vertical(s, c)]}
    />
  )
}
