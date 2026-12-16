let parser = require('postcss-value-parser')

// CSS named colors, stored as RGB hex values to keep the table small.
let names = {
  aliceblue: 'f0f8ff',
  antiquewhite: 'faebd7',
  aqua: '00ffff',
  aquamarine: '7fffd4',
  azure: 'f0ffff',
  beige: 'f5f5dc',
  bisque: 'ffe4c4',
  black: '000000',
  blanchedalmond: 'ffebcd',
  blue: '0000ff',
  blueviolet: '8a2be2',
  brown: 'a52a2a',
  burlywood: 'deb887',
  cadetblue: '5f9ea0',
  chartreuse: '7fff00',
  chocolate: 'd2691e',
  coral: 'ff7f50',
  cornflowerblue: '6495ed',
  cornsilk: 'fff8dc',
  crimson: 'dc143c',
  cyan: '00ffff',
  darkblue: '00008b',
  darkcyan: '008b8b',
  darkgoldenrod: 'b8860b',
  darkgray: 'a9a9a9',
  darkgreen: '006400',
  darkgrey: 'a9a9a9',
  darkkhaki: 'bdb76b',
  darkmagenta: '8b008b',
  darkolivegreen: '556b2f',
  darkorange: 'ff8c00',
  darkorchid: '9932cc',
  darkred: '8b0000',
  darksalmon: 'e9967a',
  darkseagreen: '8fbc8f',
  darkslateblue: '483d8b',
  darkslategray: '2f4f4f',
  darkslategrey: '2f4f4f',
  darkturquoise: '00ced1',
  darkviolet: '9400d3',
  deeppink: 'ff1493',
  deepskyblue: '00bfff',
  dimgray: '696969',
  dimgrey: '696969',
  dodgerblue: '1e90ff',
  firebrick: 'b22222',
  floralwhite: 'fffaf0',
  forestgreen: '228b22',
  fuchsia: 'ff00ff',
  gainsboro: 'dcdcdc',
  ghostwhite: 'f8f8ff',
  gold: 'ffd700',
  goldenrod: 'daa520',
  gray: '808080',
  green: '008000',
  greenyellow: 'adff2f',
  grey: '808080',
  honeydew: 'f0fff0',
  hotpink: 'ff69b4',
  indianred: 'cd5c5c',
  indigo: '4b0082',
  ivory: 'fffff0',
  khaki: 'f0e68c',
  lavender: 'e6e6fa',
  lavenderblush: 'fff0f5',
  lawngreen: '7cfc00',
  lemonchiffon: 'fffacd',
  lightblue: 'add8e6',
  lightcoral: 'f08080',
  lightcyan: 'e0ffff',
  lightgoldenrodyellow: 'fafad2',
  lightgray: 'd3d3d3',
  lightgreen: '90ee90',
  lightgrey: 'd3d3d3',
  lightpink: 'ffb6c1',
  lightsalmon: 'ffa07a',
  lightseagreen: '20b2aa',
  lightskyblue: '87cefa',
  lightslategray: '778899',
  lightslategrey: '778899',
  lightsteelblue: 'b0c4de',
  lightyellow: 'ffffe0',
  lime: '00ff00',
  limegreen: '32cd32',
  linen: 'faf0e6',
  magenta: 'ff00ff',
  maroon: '800000',
  mediumaquamarine: '66cdaa',
  mediumblue: '0000cd',
  mediumorchid: 'ba55d3',
  mediumpurple: '9370db',
  mediumseagreen: '3cb371',
  mediumslateblue: '7b68ee',
  mediumspringgreen: '00fa9a',
  mediumturquoise: '48d1cc',
  mediumvioletred: 'c71585',
  midnightblue: '191970',
  mintcream: 'f5fffa',
  mistyrose: 'ffe4e1',
  moccasin: 'ffe4b5',
  navajowhite: 'ffdead',
  navy: '000080',
  oldlace: 'fdf5e6',
  olive: '808000',
  olivedrab: '6b8e23',
  orange: 'ffa500',
  orangered: 'ff4500',
  orchid: 'da70d6',
  palegoldenrod: 'eee8aa',
  palegreen: '98fb98',
  paleturquoise: 'afeeee',
  palevioletred: 'db7093',
  papayawhip: 'ffefd5',
  peachpuff: 'ffdab9',
  peru: 'cd853f',
  pink: 'ffc0cb',
  plum: 'dda0dd',
  powderblue: 'b0e0e6',
  purple: '800080',
  rebeccapurple: '663399',
  red: 'ff0000',
  rosybrown: 'bc8f8f',
  royalblue: '4169e1',
  saddlebrown: '8b4513',
  salmon: 'fa8072',
  sandybrown: 'f4a460',
  seagreen: '2e8b57',
  seashell: 'fff5ee',
  sienna: 'a0522d',
  silver: 'c0c0c0',
  skyblue: '87ceeb',
  slateblue: '6a5acd',
  slategray: '708090',
  slategrey: '708090',
  snow: 'fffafa',
  springgreen: '00ff7f',
  steelblue: '4682b4',
  tan: 'd2b48c',
  teal: '008080',
  thistle: 'd8bfd8',
  tomato: 'ff6347',
  turquoise: '40e0d0',
  violet: 'ee82ee',
  wheat: 'f5deb3',
  white: 'ffffff',
  whitesmoke: 'f5f5f5',
  yellow: 'ffff00',
  yellowgreen: '9acd32'
}

function clamp(value, max = 1) {
  return Math.max(0, Math.min(value, max))
}

/**
 * Resolve only literal sRGB colors; leave dynamic and other color spaces alone
 */
function parseColor(node) {
  if (!node) return undefined
  let value = parser.stringify(node)
    .replace(/\/\*[\s\S]*?\*\//g, ' ').toLowerCase()
  if (value === 'transparent') return [0, 0, 0, 0]
  if (Object.hasOwnProperty.call(names, value)) value = `#${names[value]}`
  if (/^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.test(value)) {
    let hex = value.slice(1)
    if (hex.length < 5) hex = hex.replace(/./g, i => i + i)
    let rgb = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16))
    return [...rgb, hex.length === 8 ? parseInt(hex.slice(6), 16) / 255 : 1]
  }
  let fn = value.match(/^(rgba?|hsla?)\(([\s\S]*)\)$/)
  if (!fn) return undefined
  let body = fn[2].trim()
  let parts
  if (body.includes(',')) {
    parts = body.split(/\s*,\s*/)
  } else {
    let split = body.split(/\s*\/\s*/)
    if (split.length > 2) return undefined
    parts = split[0].split(/\s+/).concat(split.slice(1))
  }
  if (parts.length !== 3 && parts.length !== 4) return undefined
  let units = parts.map(i => {
    return i.match(/^([+-]?(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?)(%|deg|grad|rad|turn)?$/)
  })
  if (units.some(i => !i || !Number.isFinite(Number(i[1])))) return undefined
  let hsl = fn[1].startsWith('hsl')
  let rgb = units.slice(0, 3).map(i => Number(i[1]))
  let alpha = units[3]
  if (alpha && alpha[2] && alpha[2] !== '%') return undefined
  alpha = alpha ? clamp(Number(alpha[1]) / (alpha[2] ? 100 : 1)) : 1
  if (hsl) {
    let scales = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 }
    if (units[0][2] && !scales[units[0][2]]) return undefined
    if (units.slice(1, 3).some(i => i[2] && i[2] !== '%')) return undefined
    let scale = scales[units[0][2]] || 1
    let h = (((rgb[0] % (360 / scale)) * scale) % 360 + 360) % 360
    let s = clamp(rgb[1] / 100)
    let l = clamp(rgb[2] / 100)
    rgb = [0, 8, 4].map(n => {
      let k = (n + h / 30) % 12
      let channel = Math.max(-1, Math.min(k - 3, 9 - k, 1))
      return 255 * (l - s * Math.min(l, 1 - l) * channel)
    })
  } else {
    if (units.slice(0, 3).some(i => i[2] && i[2] !== '%')) return undefined
    rgb = rgb.map((i, index) => {
      return clamp(units[index][2] ? i / 100 * 255 : i, 255)
    })
  }
  return [...rgb, alpha]
}

/**
 * A color hint is the halfway color, mixed in premultiplied-alpha sRGB
 */
function mixColors(first, second) {
  let a = parseColor(first)
  let b = parseColor(second)
  if (!a || !b) return undefined
  let alpha = (a[3] + b[3]) / 2
  let rgb = a.slice(0, 3).map((i, n) => {
    return alpha ? Math.round((i * a[3] + b[n] * b[3]) / (2 * alpha)) : 0
  }).join(', ')
  if (alpha === 1) return `rgb(${rgb})`
  return `rgba(${rgb}, ${Number(alpha.toFixed(5))})`
}

module.exports = mixColors
