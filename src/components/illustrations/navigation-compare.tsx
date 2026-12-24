import type { ReactNode } from 'react'
import { type DrawGroup, Drawing, Label } from './frame'
import { type Space, chevron, roundRect, space, spread } from './geometry'
import type { IllustrationProps } from './types'

export type NavigationCompareProps = IllustrationProps & {
  /** Three ways through one form: the tree, the breadcrumb, the chosen one. */
  options?: readonly [NavigationOption, NavigationOption, NavigationOption]
}
type NavigationOption = { name: string; note: string }

const H = space(960, 400)
const V = space(360, 860)

type Rect = { x: number; y: number; w: number; h: number }

const Bar = ({ x, y, w, faint }: { x: number; y: number; w: number; faint?: boolean }) => (
  <path d={`M${x} ${y}h${w}`} className={faint ? 'il-faint' : undefined} pathLength="1" data-draw="" />
)

/** A tree over four levels: each level is indented, so its title breaks onto a second line. */
function Tree({ r }: { r: Rect }) {
  const pad = r.w * 0.09
  const ys = spread(r.y + r.h * 0.16, r.y + r.h * 0.78, 4)
  const right = r.x + r.w - pad
  return ys.map((y, i) => {
    const x = r.x + pad + (r.w - 2 * pad) * 0.17 * i
    const text = x + 16
    return (
      <g key={i}>
        <path d={chevron([x + 5, y], i === 3 ? 0 : 90, 6)} pathLength="1" data-draw="" />
        <Bar x={text} y={y} w={right - text} />
        {i > 0 && <Bar x={text} y={y + 13} w={(right - text) * (0.25 + i * 0.2)} />}
      </g>
    )
  })
}

/** A breadcrumb: four titles on one line, each cut short. */
function Breadcrumb({ r }: { r: Rect }) {
  const pad = r.w * 0.09
  const y = r.y + r.h * 0.2
  const step = (r.w - 2 * pad) / 4
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const x = r.x + pad + step * i
        return (
          <g key={i}>
            <Bar x={x} y={y} w={step * 0.34} />
            {[0, 1, 2].map((d) => (
              <circle key={d} cx={x + step * 0.46 + d * 5} cy={y} r={0.8} pathLength="1" data-draw="" />
            ))}
            {i < 3 && <path d={chevron([x + step * 0.92, y], 0, 5)} pathLength="1" data-draw="" />}
          </g>
        )
      })}
      {spread(r.y + r.h * 0.42, r.y + r.h * 0.82, 4).map((ly, i) => (
        <Bar key={i} x={r.x + pad} y={ly} w={(r.w - 2 * pad) * (i % 2 ? 0.7 : 1)} faint />
      ))}
    </>
  )
}

/** The chosen one: a way back on top, then only the steps of the open part, the current one tinted. */
function Focus({ r }: { r: Rect }) {
  const pad = r.w * 0.09
  const x = r.x + pad
  const top = r.y + r.h * 0.16
  const ys = spread(r.y + r.h * 0.38, r.y + r.h * 0.84, 4)
  const row = r.h * 0.13
  const w = r.w - 2 * pad
  return (
    <>
      <path d={chevron([x + 1, top], 180, 7)} pathLength="1" data-draw="" />
      <Bar x={x + 1} y={top} w={w * 0.4} />
      {ys.map((y, i) => (
        <g key={i}>
          {i === 1 && (
            <>
              <path d={roundRect(x, y - row / 2, w, row, 5)} data-draw-fill="" />
              <path d={roundRect(x, y - row / 2, w, row, 5)} pathLength="1" data-draw="" />
            </>
          )}
          <Bar x={x + 12} y={y} w={(w - 24) * (i === 1 ? 0.8 : 0.66)} faint={i !== 1} />
        </g>
      ))}
    </>
  )
}

function draw(s: Space, key: 'h' | 'v', options: readonly NavigationOption[]): DrawGroup[] {
  const rects: Rect[] =
    key === 'h'
      ? [0, 1, 2].map((i) => ({ x: 24 + i * 314, y: 56, w: 284, h: 256 }))
      : [0, 1, 2].map((i) => ({ x: 0, y: 32 + i * 288, w: 360, h: 192 }))
  const inside: ((r: Rect) => ReactNode)[] = [
    (r) => <Tree r={r} />,
    (r) => <Breadcrumb r={r} />,
    (r) => <Focus r={r} />,
  ]
  return rects.map((r, i) => ({
    plate: (
      <>
        <path
          d={roundRect(r.x, r.y, r.w, r.h, 8)}
          className={i < 2 ? 'il-faint' : undefined}
          pathLength="1"
          data-draw=""
        />
        {inside[i](r)}
      </>
    ),
    pins: (
      <>
        <Label s={s} at={[r.x, r.y]} dy={-12} text={options[i].name} tone={i < 2 ? 'muted' : 'text'} />
        <Label
          s={s}
          at={[r.x, r.y + r.h]}
          dy={12}
          valign="top"
          tone="muted"
          wrap={key === 'h' ? 21 : 34}
          text={options[i].note}
        />
      </>
    ),
  }))
}

/**
 * Three ways to navigate one long form: a tree over four levels (titles break), a breadcrumb
 * (titles are cut) and the chosen one (only the open part, with one way back). Titles are drawn as
 * bars, never as real screens. Horizontal 960×400; vertical 360×860 below 640 px. One group each.
 */
export function NavigationCompare({
  options = [
    { name: 'Tree', note: 'Long titles break' },
    { name: 'Breadcrumb', note: 'Long titles are cut' },
    { name: 'Chosen', note: 'Only the open part, one click back' },
  ],
  title = 'Three ways to navigate a long form',
  description,
  ...props
}: NavigationCompareProps) {
  const desc = description ?? options.map((o) => `${o.name}: ${o.note}.`).join(' ')
  return (
    <Drawing
      slug="navigation-compare"
      title={title}
      desc={desc}
      {...props}
      h={[H, (s, k) => draw(s, k, options)]}
      v={[V, (s, k) => draw(s, k, options)]}
    />
  )
}
