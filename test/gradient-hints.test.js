let postcss = require('postcss')
let { test } = require('uvu')
let { equal } = require('uvu/assert')

let autoprefixer = require('..')

let prefixer = autoprefixer({ overrideBrowserslist: ['Chrome 25'] })

for (let value of [
  'linear-gradient(red 10%, 30%, blue 90%)',
  'linear-gradient(to right, red, 30%, blue)',
  'radial-gradient(circle at center, red, 30%, blue)',
  'repeating-linear-gradient(red, 30%, blue)',
  'repeating-radial-gradient(red, 30%, blue)',
  'linear-gradient(red, 0, blue)',
  'linear-gradient(red, calc(20% + 10%), blue)',
  'linear-gradient(red, min(20%, 30%), blue)',
  'linear-gradient(red, max(20%, 30%), blue)',
  'linear-gradient(red, clamp(20%, 30%, 40%), blue)',
  'linear-gradient(red, /* hint */ 30% /* end */, blue)',
  'linear-gradient(red, blue), linear-gradient(red, 30%, blue)',
  'linear-gradient(red, 30%, blue), linear-gradient(red, blue)'
]) {
  test(`skips WebKit gradient with a color hint: ${value}`, () => {
    let input = `a { background-image: ${value} }`
    let result = postcss([prefixer]).process(input, { from: undefined })
    equal(/-webkit-(repeating-)?(linear|radial)-gradient\(/.test(result.css), false)
    equal(result.css.includes(value), true)
    equal(
      result.warnings().map(i => i.text),
      ['Gradient color hints are not supported by old WebKit']
    )
  })
}

for (let value of [
  'linear-gradient(red 10%, blue 90%)',
  'linear-gradient(30deg, red, blue)',
  'radial-gradient(30px, red, blue)',
  'linear-gradient(rgba(0, 0, 0, 0.5), hsl(0, 50%, 50%))',
  'linear-gradient(red, var(--color), blue)'
]) {
  test(`keeps WebKit gradient without a color hint: ${value}`, () => {
    let result = postcss([prefixer]).process(`a { background: ${value} }`)
    equal(result.css.includes('-webkit-'), true)
    equal(result.css.includes(value), true)
    equal(result.warnings().length, 0)
  })
}

test('keeps Mozilla gradients with color hints', () => {
  let instance = autoprefixer({ overrideBrowserslist: ['Firefox 15'] })
  let input = 'a { background: linear-gradient(red, 30%, blue) }'
  let result = postcss([instance]).process(input)
  equal(result.css.includes('-moz-linear-gradient(red, 30%, blue)'), true)
})

test('warns once when both WebKit gradient syntaxes are skipped', () => {
  let instance = autoprefixer({ overrideBrowserslist: ['Chrome 4', 'Chrome 25'] })
  let input = 'a { background: linear-gradient(red, 30%, blue) }'
  let result = postcss([instance]).process(input, { from: undefined })
  equal(result.css.includes('-webkit-'), false)
  equal(result.warnings().length, 1)
})

test('does not warn about color hints after an ignore comment', () => {
  let input =
    'a {\n  /* autoprefixer: ignore next */\n' +
    '  background: linear-gradient(red, 30%, blue)\n}'
  let result = postcss([prefixer]).process(input, { from: undefined })
  equal(result.warnings().length, 0)
})

test.run()
