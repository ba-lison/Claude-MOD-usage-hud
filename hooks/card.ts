import { miniClawd } from './clawd'

// The card's two rows, drawn as one SVG on surfaces that take it: hairline bars with
// a walking mini Clawd at the tip, figures, and the detail in two aligned columns.
// The columns start at these x's and move right when a text would run into the next one.
export const CARD = {
  width: 640,
  height: 52,
  row1: 16,
  row2: 40,
  label: 0,
  bar: 88,
  barWidth: 180,
  pct: 288,
  detail: 352,
  tail: 466, // the detail's second column, so both rows' "faltam" line up
} as const

const FONT = 13
const SMALL = 11
const GAP = 14 // between a text's end and the next column
const SEP_GAP = 14 // from the separator dot to the second column

export const INK = {
  label: '#7c7c82',
  of100: '#525257',
  detail: '#85858b',
  sep: '#3f3f44',
  faded: '#6e6e73',
  remaining: '#a1a1a6',
  lime: '#a3e635',
} as const

export type Run = { text: string; color: string }

export type Row = {
  id: string
  label: string
  pct: number | null
  // The figure: its text, color, and whether "/100%" follows it.
  figure: { text: string; color: string; of100: boolean }
  // The detail's first column, and its second after a separator dot.
  lead: Run | null
  tail: readonly Run[]
  // The fill's two ends; the mini Clawd wears the second.
  fill: readonly [string, string]
  isHopping: boolean
}

// The last percent each bar was drawn at, so a new figure grows from the old one.
const drawnAt = new Map<string, number>()

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// A generous guess of a text's width in a UI sans (Inter, Segoe UI), in ems per character,
// so the columns err toward a little extra space instead of an overlap.
function em(ch: string): number {
  if (/[0-9]/.test(ch)) return 0.62 // tabular figures
  if (ch === ' ') return 0.3
  if (/[.,:;·'|!il]/.test(ch)) return 0.32
  if (/[/()\-–fjrt]/.test(ch)) return 0.42
  if (/[mwMW%]/.test(ch)) return 0.9
  if (/[A-Z]/.test(ch)) return 0.7
  return 0.58
}

export function textWidth(text: string, size = FONT, bold = false): number {
  let w = 0
  for (const ch of text) w += em(ch)
  return w * size * (bold ? 1.05 : 1)
}

function figureWidth(row: Row): number {
  return textWidth(row.figure.text, FONT, true) + (row.figure.of100 ? 2 + textWidth('/100%', SMALL) : 0)
}

function runsWidth(runs: readonly Run[]): number {
  return runs.reduce((w, run) => w + textWidth(run.text), 0)
}

// Where each column starts, shared by both rows so they stay aligned.
export function layout(rows: readonly Row[]): { detail: number; tail: number; width: number } {
  const detail = Math.max(CARD.detail, ...rows.map(row => CARD.pct + figureWidth(row) + GAP))
  const tail = Math.max(CARD.tail, ...rows.map(row => (row.lead ? detail + textWidth(row.lead.text) + GAP + SEP_GAP : 0)))
  const width = Math.max(CARD.width, ...rows.map(row => Math.ceil((row.tail.length > 0 ? tail : detail) + runsWidth(row.tail) + 4)))
  return { detail, tail, width }
}

function hairline(row: Row, cy: number): string {
  const p = Math.min(Math.max(row.pct ?? 0, 0), 100)
  const prev = drawnAt.get(row.id) ?? 0
  drawnAt.set(row.id, p)
  const x = CARD.bar
  const w = (p / 100) * CARD.barWidth
  const w0 = (prev / 100) * CARD.barWidth
  const ease = 'dur=".7s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".16 1 .3 1"'
  const walker =
    row.pct !== null
      ? [
          `<g transform="translate(${x + w} ${cy - 1})">`,
          `<animateTransform attributeName="transform" type="translate" from="${x + w0} ${cy - 1}" to="${x + w} ${cy - 1}" ${ease}/>`,
          miniClawd(row.fill[1], row.isHopping),
          '</g>',
        ].join('')
      : ''
  return [
    `<linearGradient id="${row.id}-fill" x1="0" x2="1"><stop offset="0" stop-color="${row.fill[0]}"/><stop offset="1" stop-color="${row.fill[1]}"/></linearGradient>`,
    `<rect x="${x}" y="${cy - 1}" width="${CARD.barWidth}" height="2" rx="1" fill="#ffffff" fill-opacity=".07"/>`,
    `<rect x="${x}" y="${cy - 1}" width="${w}" height="2" rx="1" fill="url(#${row.id}-fill)">`,
    `<animate attributeName="width" from="${w0}" to="${w}" ${ease}/></rect>`,
    walker,
  ].join('')
}

function texts(row: Row, cy: number, at: { detail: number; tail: number }): string {
  const y = `y="${cy}" dominant-baseline="central"`
  const figure = row.figure.of100
    ? `<tspan fill="${row.figure.color}" font-weight="500">${esc(row.figure.text)}</tspan><tspan fill="${INK.of100}" font-size="${SMALL}" dx="2">/100%</tspan>`
    : `<tspan fill="${row.figure.color}" font-weight="500">${esc(row.figure.text)}</tspan>`
  const tail = row.tail.map(run => `<tspan fill="${run.color}">${esc(run.text)}</tspan>`).join('')
  return [
    `<text x="${CARD.label}" ${y} fill="${INK.label}">${esc(row.label)}</text>`,
    `<text x="${CARD.pct}" ${y}>${figure}</text>`,
    row.lead ? `<text x="${at.detail}" ${y} fill="${row.lead.color}">${esc(row.lead.text)}</text>` : '',
    row.tail.length > 0
      ? `<text x="${at.tail - SEP_GAP}" ${y} fill="${INK.sep}">·</text><text x="${at.tail}" ${y}>${tail}</text>`
      : '',
  ].join('')
}

// The SVG and its width: wider than CARD.width only when a text needs the room.
export function svgCard(rows: readonly [Row, Row]): { source: string; width: number } {
  const [one, two] = rows
  const at = layout(rows)
  const source = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${at.width}" height="${CARD.height}" viewBox="0 0 ${at.width} ${CARD.height}"`,
    ` font-family="Inter, -apple-system, 'Segoe UI', system-ui, sans-serif" font-size="${FONT}" style="font-variant-numeric:tabular-nums">`,
    hairline(one, CARD.row1),
    texts(one, CARD.row1, at),
    hairline(two, CARD.row2),
    texts(two, CARD.row2, at),
    '</svg>',
  ].join('')
  return { source, width: at.width }
}
