let postcss = require('postcss')
let { test } = require('uvu')
let { equal } = require('uvu/assert')

let autoprefixer = require('..')

let prefixer = autoprefixer({ overrideBrowserslist: ['Chrome 25'] })

function check(value, expected, instance = prefixer) {
  let result = postcss([instance]).process(`a { background-image: ${value} }`)
  equal(result.root.first.nodes.map(i => {
    return i.raws.value && i.raws.value.value === i.value ? i.raws.value.raw : i.value
  }), [expected, value])
}

for (let [colors, mixed] of [
  ['red 10%, 30%, blue 90%', 'rgb(128, 0, 128)'],
  ['#f00, 30%, #00f', 'rgb(128, 0, 128)'],
  ['#f008, 30%, #00f8', 'rgba(128, 0, 128, 0.53333)'],
  ['#ff0000, 30%, #0000ff', 'rgb(128, 0, 128)'],
  ['#ff000080, 30%, #0000ffff', 'rgba(85, 0, 170, 0.75098)'],
  ['rgb(255, 0, 0), 30%, rgb(0%, 0%, 100%)', 'rgb(128, 0, 128)'],
  ['rgba(255, 0, 0, .5), 30%, rgba(0, 0, 255, 100%)',
    'rgba(85, 0, 170, 0.75)'],
  ['rgb(100% 0 0 / 50%), 30%, rgba(0 0 100% / 1)',
    'rgba(85, 0, 170, 0.75)'],
  ['RGB(255 0 0), 30%, rgb(0 0 255)', 'rgb(128, 0, 128)'],
  ['hsl(0, 100%, 50%), 30%, hsl(240, 100%, 50%)', 'rgb(128, 0, 128)'],
  ['hsla(0, 100%, 50%, .5), 30%, hsla(240, 100%, 50%, 1)',
    'rgba(85, 0, 170, 0.75)'],
  ['hsl(-360deg 100% 50% / 50%), 30%, hsla(240deg 100% 50% / 100%)',
    'rgba(85, 0, 170, 0.75)'],
  ['hsl(400grad 100% 50%), 30%, hsl(.6666666667turn 100% 50%)',
    'rgb(128, 0, 128)'],
  ['hsl(3.141592653589793rad 100% 50%), 30%, white', 'rgb(128, 255, 255)'],
  ['hsl(0 0% 50%), 30%, rgb(127.5 127.5 127.5)', 'rgb(128, 128, 128)'],
  ['hsl(120 100 50), 30%, lime', 'rgb(0, 255, 0)'],
  ['rgb(-1 300 0 / 200%), 30%, lime', 'rgb(0, 255, 0)'],
  ['hsl(120, 200%, -1%), 30%, black', 'rgb(0, 0, 0)'],
  ['rgba(0,0,0,0) 0, 50%, #fff 100%', 'rgba(255, 255, 255, 0.5)'],
  ['transparent, 30%, ReBeccAPurple', 'rgba(102, 51, 153, 0.5)'],
  ['transparent, 30%, #fff0', 'rgba(0, 0, 0, 0)'],
  ['red, 30%, blue 90%', 'rgb(128, 0, 128)'],
  ['red, blue, 30%, lime', 'rgb(0, 128, 128)'],
  ['red, 30%, blue, lime', 'rgb(128, 0, 128)'],
  ['red 0%, blue, 30%, lime, white 100%', 'rgb(0, 128, 128)'],
  ['rgb(2.55e2, +0, -0), 30%, #00F', 'rgb(128, 0, 128)'],
  ['red 10%, 30%, blue', 'rgb(128, 0, 128)'],
  ['red 0% 10%, 30%, blue 90% 100%', 'rgb(128, 0, 128)'],
  ['rgb(255 /* red */ 0 0), 30%, blue', 'rgb(128, 0, 128)']
]) {
  test(`computes WebKit hint color: ${colors}`, () => {
    let hint = colors.startsWith('rgba(0,0,0,0) 0,') ? '50%' : '30%'
    let expected = colors.replace(hint, `${mixed} ${hint}`)
    check(`linear-gradient(${colors})`, `-webkit-linear-gradient(${expected})`)
  })
}

for (let [value, expected] of [
  ['linear-gradient(red, /* hint */ 30% /* end */, blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) /* hint */ 30% /* end */, blue)'],
  ['linear-gradient(to right, red, 30%, blue)',
    '-webkit-linear-gradient(left, red, rgb(128, 0, 128) 30%, blue)'],
  ['radial-gradient(circle at center, red, 30%, blue)',
    '-webkit-radial-gradient(center, circle, red, rgb(128, 0, 128) 30%, blue)'],
  ['repeating-linear-gradient(red, 30%, blue)',
    '-webkit-repeating-linear-gradient(red, rgb(128, 0, 128) 30%, blue)'],
  ['repeating-radial-gradient(red, 30%, blue)',
    '-webkit-repeating-radial-gradient(red, rgb(128, 0, 128) 30%, blue)'],
  ['linear-gradient(red, 0, blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) 0, blue)'],
  ['linear-gradient(red, calc(20% + 10%), blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) -webkit-calc(20% + 10%), blue)'],
  ['linear-gradient(red, min(20%, 30%), blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) min(20%, 30%), blue)'],
  ['linear-gradient(red, max(20%, 30%), blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) max(20%, 30%), blue)'],
  ['linear-gradient(red, clamp(20%, 30%, 40%), blue)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) clamp(20%, 30%, 40%), blue)'],
  ['linear-gradient(red, 20%, blue, 70%, lime)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) 20%, blue, ' +
      'rgb(0, 128, 128) 70%, lime)'],
  ['linear-gradient(red, blue), linear-gradient(red, 30%, blue)',
    '-webkit-linear-gradient(red, blue), ' +
      '-webkit-linear-gradient(red, rgb(128, 0, 128) 30%, blue)'],
  ['linear-gradient(red, 30%, blue), radial-gradient(white, 70%, black)',
    '-webkit-linear-gradient(red, rgb(128, 0, 128) 30%, blue), ' +
      '-webkit-radial-gradient(white, rgb(128, 128, 128) 70%, black)']
]) {
  test(`converts WebKit hints: ${value}`, () => {
    check(value, expected)
  })
}

for (let colors of [
  'var(--a), 30%, blue',
  'red, 30%, currentColor',
  'color(srgb 1 0 0), 30%, blue',
  'unknown(1), 30%, blue',
  'CanvasText, 30%, blue',
  'red, 30%, var(--a, blue)',
  'rgb(from red r g b), 30%, blue',
  'red, 30%, rgb(none 0 0)',
  'red, 30%, #12345',
  'red, 30%, rgb(1 2)',
  'red, 30%, rgb(1, 2, 3 / .5)',
  'red, 30%, rgb(1 2 3 / .5 / .5)',
  'red, 30%, rgb(1% 2deg 3)',
  'red, 30%, rgb(1 2 3 / 1deg)',
  'red, 30%, hsl(0% 50% 50%)',
  'red, 30%, hsl(0 50deg 50%)',
  'red, 30%, rgb(1e999 0 0)',
  'red, 30%,',
  'red, 30%',
  'red, 20%, 30%, blue'
]) {
  test(`skips unresolved WebKit hint: ${colors}`, () => {
    let value = `linear-gradient(${colors})`
    let result = postcss([prefixer]).process(`a { background-image: ${value} }`)
    equal(result.root.first.nodes.map(i => i.value), [value])
  })
}

for (let value of [
  'linear-gradient(red, 30%, blue), radial-gradient(var(--a), 50%, white)',
  'radial-gradient(var(--a), 50%, white), linear-gradient(red, 30%, blue)',
  'linear-gradient(red, 30%, blue), linear-gradient(var(--a), 50%, white)'
]) {
  test(`skips the WebKit declaration for unresolved layers: ${value}`, () => {
    let result = postcss([prefixer]).process(`a { background-image: ${value} }`)
    equal(result.root.first.nodes.map(i => i.value), [value])
  })
}

for (let [value, expected] of [
  ['linear-gradient(red 10%, blue 90%)',
    '-webkit-linear-gradient(red 10%, blue 90%)'],
  ['linear-gradient(30deg, red, blue)',
    '-webkit-linear-gradient(60deg, red, blue)'],
  ['radial-gradient(30px, red, blue)',
    '-webkit-radial-gradient(30px, red, blue)'],
  ['linear-gradient(rgba(0, 0, 0, 0.5), hsl(0, 50%, 50%))',
    '-webkit-linear-gradient(rgba(0, 0, 0, 0.5), hsl(0, 50%, 50%))'],
  ['linear-gradient(red, var(--color), blue)',
    '-webkit-linear-gradient(red, var(--color), blue)'],
  ['linear-gradient(30%, red, blue)',
    '-webkit-linear-gradient(30%, red, blue)']
]) {
  test(`keeps WebKit gradient without a color hint: ${value}`, () => {
    check(value, expected)
  })
}

test('keeps Mozilla gradients with color hints', () => {
  check(
    'linear-gradient(red, 30%, blue)',
    '-moz-linear-gradient(red, 30%, blue)',
    autoprefixer({ overrideBrowserslist: ['Firefox 15'] })
  )
})

test.run()
