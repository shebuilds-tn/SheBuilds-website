#!/usr/bin/env node
// Draws the built-in blog covers (src/content/blogs/covers/*.svg, 1200x400).
// Each cover is a small scene of props from the site's illustrations, floating as stickers on graph
// paper, with loose pieces in the footer BlockGame's style. Edit here, then re-run:
//   node scripts/make-blog-covers.mjs [outDir]
// Colours are hex because an SVG shown through <img> can't read the site's CSS tokens; keep them in step
// with src/index.css (@theme) and BlockGame.css. Covers per category: CATEGORY_COVERS in blogSchema.js.
import { mkdirSync, writeFileSync } from 'node:fs'

const OUT = process.argv[2] || 'src/content/blogs/covers'
const C = {
  ink: '#14100E', cream: '#F8F0E0', white: '#FFFFFF', coral: '#F87868', teal: '#50C8C8',
  yellow: '#F5B942', lavender: '#B9A6E0', orange: '#F79A55', green: '#9CCF8F', maroon: '#981020',
}
// Grid line: the background mixed 20% toward ink, like .blogs__media-pattern
const gridLine = (hex) => {
  const a = hex.match(/\w\w/g).map((h) => parseInt(h, 16))
  const b = C.ink.match(/\w\w/g).map((h) => parseInt(h, 16))
  return '#' + a.map((v, i) => Math.round(v * 0.8 + b[i] * 0.2).toString(16).padStart(2, '0')).join('')
}

// One prop: hard shadow of its body, the body, then line detail on top.
// The shadow keeps fill="none" shapes hollow (a stroked handle must not become a blob).
const prop = (body, detail = '') =>
  `<g transform="translate(8 8)" fill="${C.ink}" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round">${body.replace(/fill="(?!none)[^"]*"/g, '')}</g>` +
  `<g stroke="${C.ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${body}${detail}</g>`

// Scales a group around (600, 300), the point every scene stands on
const place = (svg, dx, dy, k = 1) => `<g transform="translate(${600 + dx} ${300 + dy}) scale(${k}) translate(-600 -300)">${svg}</g>`

// ---- Props: cx is the centre, y the line they stand on ----
// Laptop; screen 'code' shows </>, 'notes' shows lines of text
const laptop = (cx, y, screen = 'code') =>
  prop(
    `<rect x="${cx - 110}" y="${y - 170}" width="220" height="150" rx="12" fill="${C.cream}"/><path d="M${cx - 140} ${y - 20}H${cx + 140}L${cx + 156} ${y}H${cx - 156}Z" fill="${C.white}"/>`,
    `<rect x="${cx - 90}" y="${y - 150}" width="180" height="110" rx="6" fill="${C.ink}" stroke="none"/>` +
      (screen === 'code'
        ? `<path d="M${cx - 38} ${y - 118}L${cx - 64} ${y - 95}L${cx - 38} ${y - 72}M${cx + 38} ${y - 118}L${cx + 64} ${y - 95}L${cx + 38} ${y - 72}" stroke="${C.yellow}" stroke-width="7" fill="none"/><path d="M${cx + 10} ${y - 124}L${cx - 10} ${y - 66}" stroke="${C.coral}" stroke-width="7"/>`
        : `<path d="M${cx - 62} ${y - 122}H${cx + 40}M${cx - 62} ${y - 100}H${cx + 62}M${cx - 62} ${y - 78}H${cx + 20}" stroke="${C.teal}" stroke-width="8"/><path d="M${cx - 62} ${y - 56}H${cx}" stroke="${C.yellow}" stroke-width="8"/>`),
  )

// Chat bubble with a sparkle: the AI cue
const chatBubble = (cx, cy) =>
  prop(
    `<path d="M${cx - 70} ${cy - 50}H${cx + 70}Q${cx + 86} ${cy - 50} ${cx + 86} ${cy - 34}V${cy + 30}Q${cx + 86} ${cy + 46} ${cx + 70} ${cy + 46}H${cx - 20}L${cx - 52} ${cy + 76}V${cy + 46}H${cx - 70}Q${cx - 86} ${cy + 46} ${cx - 86} ${cy + 30}V${cy - 34}Q${cx - 86} ${cy - 50} ${cx - 70} ${cy - 50}Z" fill="${C.white}"/>`,
    `<path d="M${cx} ${cy - 32}Q${cx} ${cy - 2} ${cx + 30} ${cy - 2}Q${cx} ${cy - 2} ${cx} ${cy + 28}Q${cx} ${cy - 2} ${cx - 30} ${cy - 2}Q${cx} ${cy - 2} ${cx} ${cy - 32}Z" fill="${C.yellow}" stroke-width="5"/>` +
      `<path d="M${cx + 46} ${cy - 30}Q${cx + 46} ${cy - 18} ${cx + 58} ${cy - 18}Q${cx + 46} ${cy - 18} ${cx + 46} ${cy - 6}Q${cx + 46} ${cy - 18} ${cx + 34} ${cy - 18}Q${cx + 46} ${cy - 18} ${cx + 46} ${cy - 30}Z" fill="${C.teal}" stroke-width="4"/>`,
  )

// Tamil Nadu filter coffee: a steel tumbler standing in its davara. s scales it; steam optional.
const STEEL = '#DCD6CB' // cream pushed toward ink: reads as steel beside the palette
const coffee = (cx, y, s = 1, steam = true) => {
  const k = (v) => v * s
  return prop(
    `<path d="M${cx - k(64)} ${y - k(34)}H${cx + k(64)}L${cx + k(50)} ${y}H${cx - k(50)}Z" fill="${STEEL}"/>` +
      `<path d="M${cx - k(34)} ${y - k(128)}H${cx + k(34)}L${cx + k(25)} ${y - k(30)}H${cx - k(25)}Z" fill="${STEEL}"/>` +
      `<rect x="${cx - k(38)}" y="${y - k(134)}" width="${k(76)}" height="${k(14)}" rx="${k(5)}" fill="${C.white}"/>`,
    `<path d="M${cx - k(64)} ${y - k(34)}Q${cx} ${y - k(22)} ${cx + k(64)} ${y - k(34)}" fill="none" stroke-width="4"/>` +
      `<path d="M${cx - k(16)} ${y - k(112)}L${cx - k(11)} ${y - k(44)}" stroke="${C.white}" stroke-width="${k(7)}"/>` +
      (steam ? `<path d="M${cx - k(10)} ${y - k(146)}Q${cx - k(22)} ${y - k(162)} ${cx - k(10)} ${y - k(178)}M${cx + k(12)} ${y - k(146)}Q${cx} ${y - k(162)} ${cx + k(12)} ${y - k(178)}" fill="none" stroke-width="5"/>` : ''),
  )
}

// Pointed teal leaf (the logo's) from (x, y) to (x + dx, y + dy)
const leaf = (x, y, dx, dy) => {
  const mx = x + dx / 2, my = y + dy / 2, nx = -dy * 0.35, ny = dx * 0.35
  return `<path d="M${x} ${y}Q${mx + nx} ${my + ny} ${x + dx} ${y + dy}Q${mx - nx} ${my - ny} ${x} ${y}Z" fill="${C.teal}"/>`
}

// The hero's hexagon-pot plant: r = pot radius, stem = height above the pot, leaves = side leaves
const plant = (cx, y, r, stem, leaves, pot = C.yellow) => {
  const h = r * 0.87
  const top = y - 2 * h
  const ls = []
  for (let i = 0; i < leaves; i++) {
    const ly = top - stem * ((i + 1) / (leaves + 0.6))
    const s = r * 0.9 + i * 4
    ls.push(i % 2 ? leaf(cx, ly, s, -s * 0.55) : leaf(cx, ly, -s, -s * 0.55))
  }
  ls.push(leaf(cx, top - stem + 4, 0, -r * 0.9))
  return prop(
    `<path d="M${cx} ${top}V${top - stem}" fill="none"/>${ls.join('')}<path d="M${cx - r} ${y - h}L${cx - r / 2} ${top}H${cx + r / 2}L${cx + r} ${y - h}L${cx + r / 2} ${y}H${cx - r / 2}Z" fill="${pot}"/>`,
    `<path d="M${cx - r / 2} ${top}L${cx} ${top + h * 0.5}L${cx + r / 2} ${top}M${cx} ${top + h * 0.5}V${y}" fill="none" stroke-width="4"/>`,
  )
}

// Party bunting across the top (drawn outside the scaled scene)
const bunting = (x1, x2, colors) => {
  const n = 9, step = (x2 - x1) / n
  const flags = Array.from({ length: n }, (_, i) => {
    const x = x1 + i * step + 8
    const sag = 26 * Math.sin((Math.PI * (i + 0.5)) / n)
    return `<path d="M${x} ${30 + sag}H${x + step - 16}L${x + (step - 16) / 2} ${86 + sag}Z" fill="${colors[i % colors.length]}" stroke-width="7"/>`
  })
  return `<g stroke="${C.ink}" stroke-linejoin="round"><path d="M${x1 - 20} 26Q${(x1 + x2) / 2} 86 ${x2 + 20} 26" fill="none" stroke-width="7"/>${flags.join('')}</g>`
}

// The mentor's growth board: rising bars under an up arrow
const chart = () =>
  prop(
    `<rect x="450" y="70" width="300" height="240" rx="12" fill="${C.cream}"/>`,
    `<rect x="490" y="236" width="38" height="44" fill="${C.teal}" stroke-width="5"/><rect x="548" y="210" width="38" height="70" fill="${C.coral}" stroke-width="5"/><rect x="606" y="178" width="38" height="102" fill="${C.teal}" stroke-width="5"/><rect x="664" y="140" width="38" height="140" fill="${C.maroon}" stroke-width="5"/>` +
      `<path d="M480 280H720" stroke-width="5"/><path d="M490 200Q580 186 680 104" fill="none" stroke="${C.maroon}" stroke-width="9"/><path d="M652 100L686 98L680 130" fill="none" stroke="${C.maroon}" stroke-width="9"/>`,
  )
const stickyNotes = () =>
  prop(`<rect x="428" y="50" width="56" height="56" rx="4" fill="${C.coral}" transform="rotate(-8 456 78)"/><rect x="470" y="64" width="50" height="50" rx="4" fill="${C.yellow}" transform="rotate(6 495 89)"/>`)

// The speaker's podium: mic and a stack of books
const podium = () =>
  prop(
    `<rect x="490" y="204" width="220" height="116" fill="${C.maroon}"/><rect x="466" y="172" width="268" height="34" rx="6" fill="${C.coral}"/><rect x="486" y="138" width="120" height="34" rx="4" fill="${C.teal}"/><rect x="498" y="106" width="96" height="32" rx="4" fill="${C.coral}"/><path d="M684 172Q688 92 636 66" fill="none" stroke-width="9"/><rect x="606" y="38" width="56" height="34" rx="17" transform="rotate(-30 634 55)" fill="${C.cream}"/>`,
    `<rect x="536" y="236" width="128" height="52" rx="6" fill="none" stroke="${C.cream}" stroke-width="5"/><path d="M590 155H600M580 122H590" stroke="${C.cream}" stroke-width="5"/><path d="M690 40Q712 52 712 78M704 18Q738 38 738 82" fill="none" stroke-width="6"/>`,
  )

// Two closed books with an open one on top
const books = () =>
  prop(
    `<rect x="460" y="254" width="280" height="52" rx="6" fill="${C.teal}"/><rect x="484" y="204" width="236" height="50" rx="6" fill="${C.coral}"/>` +
      `<path d="M600 200Q544 172 482 186V116Q544 102 600 130Z" fill="${C.white}"/><path d="M600 200Q656 172 718 186V116Q656 102 600 130Z" fill="${C.white}"/>`,
    `<path d="M700 266H728M700 280H728M700 294H728" stroke="${C.cream}" stroke-width="4"/><rect x="700" y="260" width="30" height="40" fill="${C.cream}" stroke-width="4"/><rect x="500" y="212" width="20" height="34" fill="${C.yellow}" stroke-width="4"/>` +
      `<path d="M600 130V200" stroke-width="5"/><path d="M508 136Q544 128 580 144M508 156Q544 148 580 164M620 144Q656 128 692 136M620 164Q656 148 692 156" fill="none" stroke-width="4"/>`,
  )

// Pencil with its tip resting down-left; rotated inside the prop so the shadow still falls down-right
const pencil = () =>
  prop(
    `<g transform="rotate(150 600 200)"><rect x="440" y="165" width="260" height="70" rx="6" fill="${C.coral}"/><path d="M700 165L790 200L700 235Z" fill="${C.cream}"/><rect x="400" y="165" width="48" height="70" rx="12" fill="${C.lavender}"/></g>`,
    `<g transform="rotate(150 600 200)"><path d="M448 165V235M470 165V235"/><path d="M763 190L790 200L763 210Z" fill="${C.ink}"/><path d="M460 200H690" stroke-width="4"/></g>`,
  )

const sketchpad = () =>
  prop(
    `<rect x="390" y="110" width="270" height="190" rx="10" fill="${C.white}"/>`,
    [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${420 + i * 42}" cy="110" r="9" fill="${C.cream}" stroke-width="5"/>`).join('') +
      `<circle cx="470" cy="210" r="36" fill="${C.coral}" stroke-width="5"/><path d="M530 250L572 172L614 250Z" fill="${C.teal}" stroke-width="5"/>`,
  )
const swatches = () =>
  prop([C.coral, C.teal, C.lavender].map((f, i) => `<rect x="770" y="250" width="96" height="36" rx="9" fill="${f}" transform="rotate(${-40 + i * 20} 790 286)"/>`).join(''))

// ---- Loose BlockGame pieces ----
// The game's own palette and cell style (BlockGame.css). A piece the same colour as the background turns cream.
const BLOCK = { I: '#4fc4c0', O: '#f2bf5a', L: '#f79a55', T: '#b9a6e0', S: '#aecc9d', Z: '#fa7b6b' }
const TOKEN = { I: C.teal, O: C.yellow, L: C.orange, T: C.lavender, S: C.green, Z: C.coral }
const SHAPES = {
  I: [[0, 0], [1, 0], [2, 0], [3, 0]],
  Iv: [[0, 0], [0, 1], [0, 2], [0, 3]],
  O: [[0, 0], [1, 0], [0, 1], [1, 1]],
  L: [[0, 0], [0, 1], [1, 1], [2, 1]],
  T: [[0, 0], [1, 0], [2, 0], [1, 1]],
  S: [[1, 0], [2, 0], [0, 1], [1, 1]],
  Z: [[0, 0], [1, 0], [1, 1], [2, 1]],
}
// [shape, col, row] on the 48px grid (cols from x 0, rows from y 16, row 7 = bottom). Upright, like the game.
// Left pieces stay in cols 1-5 and right ones in cols 19-23: clear of the scene and of the card's side crop.
const pieces = (bg, layout) =>
  layout
    .map(([shape, col, row]) => {
      const fill = TOKEN[shape[0]] === bg ? C.cream : BLOCK[shape[0]]
      return SHAPES[shape]
        .map(([c, r]) => {
          const x = (col + c) * 48 + 2, y = 16 + (row + r) * 48 + 2
          return `<rect x="${x}" y="${y}" width="44" height="44" rx="7" fill="${fill}" stroke="${C.ink}" stroke-width="4"/>` +
            `<path d="M${x + 9} ${y + 33}V${y + 9}H${x + 33}" fill="none" stroke="${C.white}" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round"/>`
        })
        .join('')
    })
    .join('')

// The scene is scaled 1.3x around its base point; `top` (bunting) is drawn unscaled
function cover({ bg, scene, top = '', layout }) {
  const grid = []
  for (let x = 48; x < 1200; x += 48) grid.push(`M${x} 0V400`)
  for (let y = 16; y < 400; y += 48) grid.push(`M0 ${y}H1200`)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="1200" height="400">
<rect width="1200" height="400" fill="${bg}"/>
<path d="${grid.join('')}" stroke="${gridLine(bg)}" stroke-width="2"/>
<g transform="translate(600 312) scale(1.3) translate(-600 -300)">${scene}</g>
${top}
${pieces(bg, layout)}
</svg>
`
}

const COVERS = {
  // Engineering: laptop and a filter coffee
  'preset-laptop': {
    bg: C.teal,
    scene: laptop(540, 300) + coffee(770, 300, 0.8),
    layout: [['O', 1, 0], ['I', 20, 0], ['L', 1, 6], ['S', 21, 6], ['T', 3, 3]],
  },
  // AI & Data: the mentor's growth board with sticky notes, an AI chat bubble beside it
  'preset-chart': {
    bg: C.lavender,
    scene: place(chart() + stickyNotes(), -70, 0, 0.78) + chatBubble(790, 190),
    layout: [['T', 1, 6], ['Z', 21, 6], ['Iv', 2, 1], ['O', 21, 2]],
  },
  // Design: sketchpad with shapes drawn on it, the pencil, colour swatches
  'preset-pencil': {
    bg: C.yellow,
    scene: sketchpad() + place(pencil(), 112, -82, 0.5) + swatches(),
    layout: [['L', 2, 5], ['O', 22, 6], ['S', 1, 1], ['Iv', 22, 1]],
  },
  // Marketing & Business: the speaker's podium and mic
  'preset-podium': {
    bg: C.orange,
    scene: place(podium(), 0, 0, 0.8),
    layout: [['I', 1, 7], ['Z', 20, 5], ['O', 3, 2], ['T', 20, 1]],
  },
  // Career Growth: three pots, each sprout taller than the last
  'preset-plant': {
    bg: C.green,
    scene: plant(450, 300, 32, 28, 1, C.coral) + plant(600, 300, 42, 56, 2) + plant(760, 300, 48, 84, 3, C.lavender),
    layout: [['S', 1, 6], ['Iv', 4, 1], ['T', 20, 6], ['O', 22, 1]],
  },
  // Work-Life Balance: an open book, a filter coffee, a plant
  'preset-coffee': {
    bg: C.coral,
    scene: place(books(), -120, 0, 0.8) + coffee(690, 300, 0.9) + plant(830, 300, 30, 40, 2, C.yellow),
    layout: [['Z', 1, 6], ['L', 20, 6], ['O', 2, 1], ['I', 20, 2]],
  },
  // Stories (no category default; authors pick it): a stack of books, a plant beside
  'preset-books': {
    bg: C.cream,
    scene: place(books(), 0, -6) + plant(820, 300, 34, 46, 2, C.lavender),
    layout: [['T', 2, 6], ['S', 20, 6], ['L', 1, 2], ['Iv', 23, 1]],
  },
  // Community Stories and the fallback: building together under bunting, two laptops sharing a filter coffee
  'preset-shebuilds': {
    bg: C.maroon,
    scene: place(laptop(420, 300) + laptop(840, 300, 'notes'), 0, 0, 0.82) + coffee(625, 300, 0.55),
    top: bunting(220, 900, [C.yellow, C.cream, C.teal, C.coral]),
    layout: [['L', 1, 6], ['S', 21, 6], ['Iv', 22, 1], ['T', 2, 2]],
  },
}

mkdirSync(OUT, { recursive: true })
for (const [name, spec] of Object.entries(COVERS)) writeFileSync(`${OUT}/${name}.svg`, cover(spec))
console.log(`make-blog-covers: wrote ${Object.keys(COVERS).length} covers to ${OUT}`)
