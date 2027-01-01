let { readFileSync } = require('fs')
let { restoreAll, spyOn } = require('nanospy')
let { join } = require('path')
let postcss = require('postcss')
let { test } = require('uvu')
let { equal, match, not, ok, throws, type } = require('uvu/assert')

let autoprefixer = require('..')

let grider = autoprefixer({
  cascade: false,
  grid: 'autoplace',
  overrideBrowserslist: ['Chrome 25', 'Edge 12', 'IE 10']
})

let cleaner = autoprefixer({
  overrideBrowserslist: []
})
let compiler = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Opera 12']
})
let filterer = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Safari 9', 'Firefox 39']
})
let borderer = autoprefixer({
  overrideBrowserslist: ['Safari 4', 'Firefox 3.6']
})
let cascader = autoprefixer({
  cascade: true,
  overrideBrowserslist: ['Chrome > 19', 'Firefox 21', 'IE 10']
})
let keyframer = autoprefixer({
  overrideBrowserslist: ['Chrome > 19', 'Opera 12']
})
let flexboxer = autoprefixer({
  overrideBrowserslist: ['Chrome > 19', 'Firefox 21', 'IE 10']
})
let without3d = autoprefixer({
  overrideBrowserslist: ['Opera 12', 'IE > 0']
})
let supporter = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Chrome 28', 'IE > 0']
})
let uncascader = autoprefixer({
  overrideBrowserslist: ['Firefox 15']
})
let gradienter = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Opera 12', 'Android 2.3']
})
let grouping = autoprefixer({
  grid: 'autoplace',
  overrideBrowserslist: ['Chrome 25', 'Firefox > 17', 'IE 10', 'Edge 12']
})
let ffgradienter = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Opera 12', 'Firefox 6']
})
let selectorer = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Firefox > 17', 'IE 10', 'Edge 12']
})
let fileSelectorButtoner = autoprefixer({
  overrideBrowserslist: ['Chrome > 25', 'Firefox >= 82']
})
let backdroper = autoprefixer({
  overrideBrowserslist: ['IE >= 11', 'Chrome < 32', 'Safari >= 15.4']
})
let placeholderShowner = autoprefixer({
  overrideBrowserslist: ['IE >= 10']
})
let transitionSpec = autoprefixer({
  overrideBrowserslist: ['Chrome > 19', 'Firefox 14', 'IE 10', 'Opera 12']
})
let intrinsicer = autoprefixer({
  overrideBrowserslist: ['Chrome 25', 'Firefox 22', 'Safari 10']
})
let imagerender = autoprefixer({
  overrideBrowserslist: ['iOS 8', 'iOS 6.1', 'FF 22', 'IE 11', 'Opera 12']
})
let backgrounder = autoprefixer({
  overrideBrowserslist: ['Firefox 3.6', 'Android 2.3']
})
let resolutioner = autoprefixer({
  overrideBrowserslist: ['Safari 7', 'Opera 12', 'Firefox 15']
})
let letterer = autoprefixer({
  overrideBrowserslist: ['Safari 15']
})
let overscroller = autoprefixer({
  overrideBrowserslist: ['Edge 17']
})
let clipper = autoprefixer({
  overrideBrowserslist: ['Safari 7', 'Edge 14']
})
let example = autoprefixer({
  overrideBrowserslist: ['defaults']
})
let autofiller = autoprefixer({
  overrideBrowserslist: ['Chrome > 90', 'Firefox >= 82']
})
let textDecorator = autoprefixer({
  overrideBrowserslist: ['Chrome >= 57', 'Firefox >= 36', 'Safari >= 12.1']
})
let content = autoprefixer({
  overrideBrowserslist: [
    '> 2%',
    'last 2 years',
    'ie 11',
    'not ie_mob > 0',
    'not dead'
  ]
})

function prefixer(name) {
  if (
    name === 'grid' ||
    name === 'grid-case' ||
    name === 'grid-gap' ||
    name === 'grid-area' ||
    name === 'grid-template' ||
    name === 'grid-template-areas'
  ) {
    return grider
  } else if (
    name === 'filter' ||
    name === 'advanced-filter' ||
    name === 'element'
  ) {
    return filterer
  } else if (
    name === 'vendor-hack' ||
    name === 'value-hack' ||
    name === 'mistakes'
  ) {
    return cleaner
  } else if (
    name === 'flexbox' ||
    name === 'flex-rewrite' ||
    name === 'double' ||
    name === 'viewport' ||
    name === 'appearance'
  ) {
    return flexboxer
  } else if (
    name === 'intrinsic' ||
    name === 'multicolumn' ||
    name === 'logical' ||
    name === 'text-decoration' ||
    name === 'at-rules'
  ) {
    return intrinsicer
  } else if (name === 'text-decoration-shorthand') {
    return textDecorator
  } else if (name === 'selectors' || name === 'placeholder') {
    return selectorer
  } else if (name === 'selectors' || name === 'file-selector-button') {
    return fileSelectorButtoner
  } else if (name === 'selectors' || name === 'backdrop') {
    return backdroper
  } else if (
    name === 'selectors' ||
    name === 'autofill' ||
    name === 'print-color-adjust'
  ) {
    return autofiller
  } else if (name === 'placeholder-shown') {
    return placeholderShowner
  } else if (name === 'backdrop-filter' || name === 'overscroll-behavior') {
    return overscroller
  } else if (name === 'background-clip' || name === 'user-select') {
    return clipper
  } else if (name === 'image-rendering' || name === 'writing-mode') {
    return imagerender
  } else if (name === 'keyframes') {
    return keyframer
  } else if (name === 'border-radius') {
    return borderer
  } else if (name === 'gradient') {
    return gradienter
  } else if (name === 'gradient-fix') {
    return ffgradienter
  } else if (name === 'grouping-rule') {
    return grouping
  } else if (name === 'cascade') {
    return cascader
  } else if (name === '3d-transform') {
    return without3d
  } else if (name === 'background-size') {
    return backgrounder
  } else if (name === 'uncascade') {
    return uncascader
  } else if (name === 'example') {
    return example
  } else if (name === 'resolution') {
    return resolutioner
  } else if (name === 'initial-letter') {
    return letterer
  } else if (name === 'supports') {
    return supporter
  } else if (name === 'transition-spec') {
    return transitionSpec
  } else if (name === 'content') {
    return content
  } else {
    return compiler
  }
}

function read(name) {
  let file = join(__dirname, '/cases/' + name + '.css')
  return readFileSync(file).toString()
}

function universalizer(string) {
  return string.replace(/\r/g, '')
}

function check(from, instance = prefixer(from)) {
  let input = read(from)
  let output = read(from + '.out')
  let result = postcss([instance]).process(input)
  equal(result.warnings().length, 0)
  equal(universalizer(result.css), universalizer(output))
}

const COMMONS = [
  'transition',
  'values',
  'keyframes',
  'gradient',
  'flex-rewrite',
  'flexbox',
  'filter',
  'border-image',
  'border-radius',
  'notes',
  'selectors',
  'placeholder',
  'placeholder-shown',
  'fullscreen',
  'intrinsic',
  'mistakes',
  'custom-prefix',
  'cascade',
  'double',
  'multicolumn',
  '3d-transform',
  'background-size',
  'supports',
  'viewport',
  'resolution',
  'logical',
  'appearance',
  'advanced-filter',
  'element',
  'image-set',
  'image-rendering',
  'mask-border',
  'writing-mode',
  'cross-fade',
  'gradient-fix',
  'text-emphasis-position',
  'grid',
  'grid-area',
  'grid-template',
  'grid-template-areas',
  'grid-gap',
  'print-color-adjust',
  'initial-letter'
]

test.after.each(() => {
  delete process.env.AUTOPREFIXER_GRID
  restoreAll()
})

test('throws on wrong options', () => {
  throws(() => {
    autoprefixer({ browser: ['chrome 25', 'opera 12'] })
  }, /overrideBrowserslist/)
  throws(() => {
    autoprefixer({
      browserslist: ['chrome 25', 'opera 12']
    })
  }, /overrideBrowserslist/)
})

let options = {
  cascade: false,
  grid: false
}

let browsers = ['chrome 25', 'opera 12']

test('sets options via options object', () => {
  let allOptions = Object.assign(options, { overrideBrowserslist: browsers })
  let instance = autoprefixer(allOptions)
  equal(instance.options, allOptions)
  equal(instance.browsers, browsers)
})

test('sets options via array of browsers as first argument and object', () => {
  let instance = autoprefixer(browsers, options)
  equal(instance.options, options)
  equal(instance.browsers, browsers)
})

test('sets options via browsers as arguments and options object', () => {
  let instance = autoprefixer(...browsers, options)
  equal(instance.options, options)
  equal(instance.browsers, browsers)
})

test('has default browsers', () => {
  type(autoprefixer.defaults.length, 'number')
})

test('shows warning on browsers option', () => {
  let consoleWarn = spyOn(console, 'warn', () => {})
  let instance = autoprefixer({
    browsers: ['last 1 version']
  })
  equal(instance.browsers, ['last 1 version'])
  equal(consoleWarn.callCount, 1)
  match(consoleWarn.calls[0][0], 'overrideBrowserslist')
})

test('passes statistics to Browserslist', () => {
  let stats = {
    chrome: {
      10: 10,
      11: 40
    },
    ie: {
      10: 10,
      11: 40
    }
  }
  match(
    autoprefixer({
      overrideBrowserslist: '> 20% in my stats',
      stats
    }).info(),
    /Browsers:\n\s\sChrome: 11\n\s\sIE: 11\n/
  )
})

test('prefixes values', () => {
  check('values')
})

test('prefixes @keyframes', () => {
  check('keyframes')
})

test('prefixes @viewport', () => {
  check('viewport')
})

test('prefixes selectors', () => {
  check('selectors')
})

test('prefixes uppercase pseudo-elements', () => {
  let css = 'input::PLACEHOLDER { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 40'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'input::-webkit-input-placeholder { color: red }\n' + css
  )
})

test('prefixes mixed-case pseudo-classes without changing selector case', () => {
  let css = '.Field#Input[type="TEXT"]:Read-Only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 39'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.Field#Input[type="TEXT"]:-moz-read-only { color: red }\n' + css
  )
})

test('prefixes every matching selector regardless of case', () => {
  let css = 'input::placeholder, textarea::PlaceHolder { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 40'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'input::-webkit-input-placeholder, ' +
      'textarea::-webkit-input-placeholder { color: red }\n' +
      css
  )
})

test('keeps unprefixed selectors in prefixed grouping rules', () => {
  let css = '.a:focus, .b:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 70'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.a:focus, .b:-moz-read-only { color: red }\n' + css
  )
})

test('does not mix selectors with other prefixes in grouping rules', () => {
  let css = '.a:focus, .b::selection, .c:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 60'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.a:focus, .b::-moz-selection { color: red }\n' +
      '.a:focus, .c:-moz-read-only { color: red }\n' +
      css
  )
})

test('drops selectors with vendor pseudos from prefixed grouping rules', () => {
  let css =
    '.a::-moz-focus-inner, .b::-webkit-scrollbar, .c:read-only ' +
    '{ color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 60'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.c:-moz-read-only { color: red }\n' + css
  )
})

test('drops selectors with newer pseudos from prefixed grouping rules', () => {
  let cases = [
    ['.a:focus-visible, .b:read-only', 'Firefox 70', '.b:-moz-read-only'],
    ['.a:has(.x), .b:read-only', 'Firefox 70', '.b:-moz-read-only'],
    [
      '.a:is(.x), .b::placeholder',
      'Chrome 50',
      '.b::-webkit-input-placeholder'
    ],
    ['.a::marker, .b:fullscreen', 'Safari 10', '.b:-webkit-full-screen']
  ]
  for (let [selector, browser, prefixed] of cases) {
    let css = `${selector} { color: red }`
    let plugin = autoprefixer({ overrideBrowserslist: [browser] })
    equal(
      postcss([plugin]).process(css, { from: undefined }).css,
      `${prefixed} { color: red }\n` + css
    )
  }
})

test('keeps CSS2 pseudos in prefixed grouping rules', () => {
  let css = '.a:HOVER, .b::after, .c:first-child, .d:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 70'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.a:HOVER, .b::after, .c:first-child, .d:-moz-read-only { color: red }\n' +
      css
  )
})

test('drops selectors with attribute flags from prefixed grouping rules', () => {
  let css =
    '[type="a" i], [type=b s], [type="c"i], [data-i], [title="d i"], ' +
    '.e:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 70'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '[data-i], [title="d i"], .e:-moz-read-only { color: red }\n' + css
  )
})

test('does not prefix grouping rules with different prefixes twice', () => {
  let css = '.a:focus, .b::selection, .c:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 60'] })
  let once = postcss([plugin]).process(css, { from: undefined }).css
  equal(postcss([plugin]).process(once, { from: undefined }).css, once)
})

test('adds hack prefixes to @supports once', () => {
  let css = '@supports (color-adjust: exact) { a { color-adjust: exact } }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '@supports ((-webkit-print-color-adjust: exact) or (color-adjust: exact)) ' +
      '{ a { -webkit-print-color-adjust: exact; color-adjust: exact } }'
  )
})

test('keeps @supports with already added hack prefixes', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
  for (let params of [
    '(-webkit-print-color-adjust:exact) or (color-adjust:exact)',
    '(color-adjust: exact) or (-webkit-print-color-adjust: exact)',
    '(-webkit-print-color-adjust: exact) or (a: b) or (color-adjust: exact)',
    '(a: b) or (color-adjust: exact) or (-webkit-print-color-adjust: exact)'
  ]) {
    let css = `@supports ${params} { a { color-adjust: exact } }`
    equal(
      postcss([plugin]).process(css, { from: undefined }).css,
      `@supports ${params} { a { -webkit-print-color-adjust: exact; color-adjust: exact } }`
    )
  }
})

test('adds hack prefixes to @supports after another condition', () => {
  let css =
    '@supports (color-adjust: exact) and (-webkit-print-color-adjust: exact) ' +
    '{ a { color-adjust: exact } }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '@supports ((-webkit-print-color-adjust: exact) or (color-adjust: exact)) ' +
      'and (-webkit-print-color-adjust: exact) ' +
      '{ a { -webkit-print-color-adjust: exact; color-adjust: exact } }'
  )
})

test('does not nest @supports on multiple runs with hack prefixes', () => {
  let cases = [
    [
      'Chrome 100',
      '@supports (color-adjust: exact) { a { color-adjust: exact } }'
    ],
    [
      'Safari 10',
      '@supports (text-decoration-skip-ink: auto) { a { text-decoration-skip-ink: auto } }'
    ],
    [
      'Chrome 100',
      '@supports not (color-adjust: exact) and (display: grid) { a { color-adjust: exact } }'
    ],
    [
      'Chrome 100',
      '@supports (-webkit-print-color-adjust:exact) or (color-adjust:exact) { a { color-adjust: exact } }'
    ]
  ]
  for (let [browser, css] of cases) {
    let plugin = autoprefixer({ overrideBrowserslist: [browser] })
    let once = postcss([plugin]).process(css, { from: undefined }).css
    let twice = postcss([plugin]).process(once, { from: undefined }).css
    equal(twice, once)
    equal(postcss([plugin]).process(twice, { from: undefined }).css, once)
  }
})

test('does not duplicate prefixed values on multiple runs with comments', () => {
  let cases = [
    [
      {},
      'a { background-image: image-set("small.png" /* keep */ 1x, ' +
        'url("logo.png") 2x) }',
      'a { background-image: -webkit-image-set(url("small.png") ' +
        '/* keep */ 1x, url("logo.png") 2x); background-image: ' +
        'image-set("small.png" /* keep */ 1x, url("logo.png") 2x) }'
    ],
    [
      {},
      'a { background-image: cross-fade(url(hero-1.png) /* first */, ' +
        'url(hero-2.png)) }',
      'a { background-image: -webkit-cross-fade(url(hero-1.png) ' +
        '/* first */, url(hero-2.png), 0.5); background-image: ' +
        'cross-fade(url(hero-1.png) /* first */, url(hero-2.png)) }'
    ],
    [
      { overrideBrowserslist: ['Chrome 25'] },
      'a { background: linear-gradient(red /* mid */, blue) }',
      'a { background: -webkit-linear-gradient(red /* mid */, blue); ' +
        'background: linear-gradient(red /* mid */, blue) }'
    ],
    [
      { overrideBrowserslist: ['Chrome 25'] },
      'a { height: calc(100% /* keep */ - 10px) }',
      'a { height: -webkit-calc(100% /* keep */ - 10px); ' +
        'height: calc(100% /* keep */ - 10px) }'
    ],
    [
      {},
      'a { background-image: image-set("a.png" 1x) /* tail */; }',
      'a { background-image: -webkit-image-set(url("a.png") 1x) /* tail */; ' +
        'background-image: image-set("a.png" 1x) /* tail */; }'
    ]
  ]
  for (let [opts, css, output] of cases) {
    let plugin = autoprefixer(opts)
    let once = postcss([plugin]).process(css, { from: undefined }).css
    equal(once, output)
    let twice = postcss([plugin]).process(once, { from: undefined }).css
    equal(twice, once)
    equal(postcss([plugin]).process(twice, { from: undefined }).css, once)
  }
})

test('does not treat comment-like text in strings or urls as comments', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 25'] })
  let cases = [
    [
      'a { background-image: -webkit-image-set(url("ab.png") 1x); ' +
        'background-image: image-set("a/*x*/b.png" 1x) }',
      'a { background-image: -webkit-image-set(url("ab.png") 1x); ' +
        'background-image: -webkit-image-set(url("a/*x*/b.png") 1x); ' +
        'background-image: image-set("a/*x*/b.png" 1x) }'
    ],
    [
      'a { background-image: -webkit-image-set(url(ab.png) 1x); ' +
        'background-image: image-set(url(a/*x*/b.png) 1x) }',
      'a { background-image: -webkit-image-set(url(ab.png) 1x); ' +
        'background-image: -webkit-image-set(url(a/*x*/b.png) 1x); ' +
        'background-image: image-set(url(a/*x*/b.png) 1x) }'
    ]
  ]
  for (let [css, output] of cases) {
    equal(postcss([plugin]).process(css, { from: undefined }).css, output)
  }
})

test('does not read colons in attributes or escapes as pseudos', () => {
  let css = '[title="a:-b-c"], .md\\:flex, .c:read-only { color: red }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Firefox 70'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '[title="a:-b-c"], .md\\:flex, .c:-moz-read-only { color: red }\n' + css
  )
})

test('prefixes resolution query', () => {
  check('resolution')
})

test('removes an obsolete ratio only when the standard feature is present', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['defaults'] })
  let ratio = 'screen and (-webkit-min-device-pixel-ratio: 0)'
  let standard = '(min-resolution: .001dpcm)'
  let css = `@media ${ratio} and ${standard} { }\n@media ${ratio} { }`
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    `@media screen and ${standard} { }\n@media ${ratio} { }`
  )
})

test('removes only duplicated resolution queries', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 109'] })
  let ratio = '(-webkit-min-device-pixel-ratio: 2)'
  let standard = '(min-resolution: 2dppx)'
  let max = '(max-resolution: 3dppx)'
  let cases = [
    [`${ratio}, ${standard}`, standard],
    [`${ratio} and ${standard}`, standard],
    [`${standard} and ${ratio}`, standard],
    [`(-webkit-max-device-pixel-ratio: 3) and ${max}`, max],
    [`${ratio} and ${max}`, `${ratio} and ${max}`],
    [`${ratio} or ${standard}`, `${ratio} or ${standard}`],
    [`${ratio} and ${standard}, print`, `${standard}, print`]
  ]
  for (let [params, output] of cases) {
    equal(
      postcss([plugin]).process(`@media ${params} { a { color: red } }`, {
        from: undefined
      }).css,
      `@media ${output} { a { color: red } }`
    )
  }
})

test('keeps prefixed resolution queries with control comment', () => {
  let css =
    '/* autoprefixer: off */ ' +
    '@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 2dppx) { }'
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 109'] })
  equal(postcss([plugin]).process(css, { from: undefined }).css, css)
})

test('does not hang on long resolution query', () => {
  let css = `@media (min-resolution: ${'9'.repeat(128000)}z) { a { color: red } }`
  let start = Date.now()
  let out = postcss([resolutioner]).process(css, { from: undefined }).css
  equal(out, css)
  ok(Date.now() - start < 2000)
})

test('removes common mistakes', () => {
  check('mistakes')
})

test('reads notes for prefixes', () => {
  check('notes')
})

test('keeps vendor-specific hacks', () => {
  check('vendor-hack')
})

test('keeps values with vendor hacks', () => {
  check('value-hack')
})

test('works with comments', () => {
  check('comments')
})

test('uses visual cascade', () => {
  check('cascade')
})

test('works with properties near', () => {
  check('double')
})

test('checks prefixed in hacks', () => {
  check('check-down')
})

test('normalize cascade after remove', () => {
  check('uncascade')
})

test('prefix decls in @supports', () => {
  check('supports')
})

test('saves declaration style', () => {
  check('style')
})

test('uses ignore next control comments', () => {
  check('ignore-next')
})

test('uses ignore next warning control comments', () => {
  let input = read('ignore-next-warning')
  let output = read('ignore-next-warning.out')
  let result = postcss([prefixer('grid')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:33:3: Gradient has outdated direction ' +
        'syntax. New syntax is like `to left` instead of `right`.'
    ]
  )
})

test('uses block control comments', () => {
  check('disabled')
})

test('has actual example in docs', () => {
  check('example')
})

test('process grouping rules correctly', () => {
  check('grouping-rule')
})

test('transition on vendor specific rule', () => {
  check('transition-spec')
})

test('ignore prefix in vendor at rules', () => {
  check('at-rules')
})

test('ignore content property', () => {
  let input = read('content')
  let result = postcss([prefixer('scope')]).process(input)
  equal(result.css, input)
})

test('uses control comments to whole scope', () => {
  let input = read('scope')
  let output = read('scope.out')
  let result = postcss([prefixer('scope')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:5:3: Second Autoprefixer control comment ' +
        'was ignored. Autoprefixer applies control comment to whole block, ' +
        'not to next rules.'
    ]
  )
})

test('sets grid option via comment', () => {
  let input = read('grid-status')
  let output = read('grid-status.out')
  let ap = autoprefixer({ overrideBrowserslist: ['last 2 versions', 'IE 11'] })
  let result = postcss([ap]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:2:1: Second Autoprefixer grid control ' +
        'comment was ignored. Autoprefixer applies control comments ' +
        'to the whole block, not to the next rules.',
      'autoprefixer: <css input>:20:3: Second Autoprefixer grid control ' +
        'comment was ignored. Autoprefixer applies control comments ' +
        'to the whole block, not to the next rules.',
      'autoprefixer: <css input>:47:3: Second Autoprefixer grid control ' +
        'comment was ignored. Autoprefixer applies control comments ' +
        'to the whole block, not to the next rules.'
    ]
  )
})

test('prefixes transition', () => {
  let input = read('transition')
  let output = read('transition.out')
  let result = postcss([prefixer('transition')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:23:3: Replace transition-property ' +
        'to transition, because Autoprefixer could not support any cases ' +
        'of transition-property and other transition-*'
    ]
  )
})

test('does not raise unnecessary warnings when prefixing transition', () => {
  check('transition-no-warning')
})

test('works with broken transition', () => {
  let input = 'a{transition:,,}'
  let output = 'a{-webkit-transition:;-o-transition:;transition:}'
  let result = postcss([prefixer('transition')]).process(input)
  equal(result.css, output)
})

test('should ignore spaces inside values', () => {
  let css = read('trim')
  equal(postcss([flexboxer]).process(css).css, css)
})

test('removes unnecessary prefixes', () => {
  let processor = postcss([cleaner])
  for (let i of COMMONS) {
    if (i === 'gradient-fix') continue
    if (i === 'cascade') continue
    if (i === 'mistakes') continue
    if (i === 'flex-rewrite') continue
    if (i === 'grid') continue
    if (i === 'grid-gap') continue
    if (i === 'grid-area') continue
    if (i === 'grid-template') continue
    if (i === 'grid-template-areas') continue
    let input = read(i + '.out')
    let output = read(i)
    equal(processor.process(input).css, output)
  }
})

test('media does not should nested', () => {
  let processor = postcss([grider])
  let input = read('grid-media-rules')
  let output = read('grid-media-rules.out')
  equal(processor.process(input).css, output)
})

test('does not remove unnecessary prefixes on request', () => {
  for (let i of ['transition', 'values', 'fullscreen']) {
    let keeper = autoprefixer({ overrideBrowserslist: [], remove: false })
    let css = read(i + '.out')
    equal(postcss([keeper]).process(css).css, css)
  }
})

test('does not add prefixes on request', () => {
  for (let i of ['transition', 'values', 'fullscreen']) {
    let remover = autoprefixer({
      add: false,
      overrideBrowserslist: ['Opera 12']
    })
    let unprefixed = read(i)
    equal(postcss([remover]).process(unprefixed).css, unprefixed)
  }
})

test('prevents doubling prefixes', () => {
  for (let i of COMMONS) {
    let processor = postcss([prefixer(i)])
    let input = read(i)
    let output = read(i + '.out')
    let result = processor.process(processor.process(input)).css
    equal(universalizer(result), universalizer(output))
    let serialized = processor.process(processor.process(input).css).css
    equal(universalizer(serialized), universalizer(output))
  }
})

function isContainerNode(node) {
  return 'nodes' in node
}

test('does not broke AST', () => {
  function checkParent(node) {
    node.walk(child => {
      type(child.parent, 'object')
      if (isContainerNode(child)) checkParent(child)
    })
  }
  for (let i of COMMONS) {
    let processor = postcss([prefixer(i)])
    let input = read(i)
    checkParent(processor.process(input).root)
  }
})

test('parses difficult files', () => {
  let input = read('syntax')
  let result = postcss([cleaner]).process(input)
  equal(result.css, input)
})

test('marks parsing errors', () => {
  throws(() => {
    postcss([cleaner]).process('a {').css
  }, '<css input>:1:1: Unclosed block')
})

test('shows file name in parse error', () => {
  throws(() => {
    postcss([cleaner]).process('a {', { from: 'a.css' }).css
  }, /a.css:1:1: /)
})

test('uses browserslist config', () => {
  let from = join(__dirname, 'cases/config/test.css')
  let input = read('config/test')
  let output = read('config/test.out')
  let processor = postcss([autoprefixer])
  equal(processor.process(input, { from }).css, output)
})

test('sets browserslist environment', () => {
  let from = join(__dirname, 'cases/config/test.css')
  let input = read('config/test')
  let output = read('config/test.production')
  let processor = postcss([autoprefixer({ env: 'development' })])
  equal(processor.process(input, { from }).css, output)
})

test('reports browserslist config as a dependency', () => {
  let from = join(__dirname, 'cases/config/test.css')
  let result = postcss([autoprefixer]).process('a { display: flex }', { from })
  equal(
    result.messages.filter(i => i.type === 'dependency'),
    [
      {
        file: join(__dirname, 'cases/config/browserslist'),
        parent: from,
        plugin: 'autoprefixer',
        type: 'dependency'
      }
    ]
  )
})

test('reports the config file of each project with same browsers', () => {
  let plugin = autoprefixer()
  let files = ['cases/config/test.css', 'cases/config-copy/test.css'].map(i => {
    let from = join(__dirname, i)
    let result = postcss([plugin]).process('a { display: flex }', { from })
    return result.messages.map(message => message.file)
  })
  equal(files, [
    [join(__dirname, 'cases/config/browserslist')],
    [join(__dirname, 'cases/config-copy/browserslist')]
  ])
})

test('does not report config file for explicit browsers', () => {
  let from = join(__dirname, 'cases/config/test.css')
  let plugin = autoprefixer({ overrideBrowserslist: ['chrome 25'] })
  let result = postcss([plugin]).process('a { display: flex }', { from })
  equal(result.messages, [])
})

test('takes values from other PostCSS plugins', () => {
  function plugin(root) {
    root.walkDecls(i => {
      i.value = 'calc(0)'
    })
  }
  let result = postcss([plugin, compiler]).process('a{width:0/**/0}')
  equal(result.css, 'a{width:-webkit-calc(0);width:calc(0)}')
})

test('has option to disable @supports support', () => {
  let css = '@supports (cursor: grab) {}'
  let instance = autoprefixer({
    overrideBrowserslist: ['Chrome 28'],
    supports: false
  })
  let result = postcss([instance]).process(css)
  equal(result.css, css)
})

test('does not prefix declarations inside @supports with supports: false', () => {
  let css =
    '@supports (position: sticky) {\n' +
    '  .a {\n' +
    '    position: sticky;\n' +
    '    user-select: none;\n' +
    '  }\n' +
    '}'
  let instance = autoprefixer({
    overrideBrowserslist: ['Safari 8', 'Chrome 30'],
    supports: false
  })
  let result = postcss([instance]).process(css)
  equal(result.css, css)
})

test('does not prefix declarations in nested @supports with supports: false', () => {
  let css =
    '@media screen {\n' +
    '  @supports (position: sticky) {\n' +
    '    .a {\n' +
    '      position: sticky;\n' +
    '    }\n' +
    '  }\n' +
    '}'
  let instance = autoprefixer({
    overrideBrowserslist: ['Safari 8', 'Chrome 30'],
    supports: false
  })
  let result = postcss([instance]).process(css)
  equal(result.css, css)
})

test('prefixes declarations inside @supports by default', () => {
  let css =
    '@supports (position: sticky) {\n' +
    '  .a {\n' +
    '    position: sticky;\n' +
    '  }\n' +
    '}'
  let instance = autoprefixer({
    overrideBrowserslist: ['Safari 8', 'Chrome 30']
  })
  let result = postcss([instance]).process(css)
  equal(
    result.css,
    '@supports (position: sticky) {\n' +
      '  .a {\n' +
      '    position: -webkit-sticky;\n' +
      '    position: sticky;\n' +
      '  }\n' +
      '}'
  )
})

test('prefixes declarations outside @supports with supports: false', () => {
  let css =
    '.a {\n' +
    '  position: sticky;\n' +
    '}\n' +
    '@supports (position: sticky) {\n' +
    '  .b {\n' +
    '    position: sticky;\n' +
    '  }\n' +
    '}'
  let instance = autoprefixer({
    overrideBrowserslist: ['Safari 8', 'Chrome 30'],
    supports: false
  })
  let result = postcss([instance]).process(css)
  equal(
    result.css,
    '.a {\n' +
      '  position: -webkit-sticky;\n' +
      '  position: sticky;\n' +
      '}\n' +
      '@supports (position: sticky) {\n' +
      '  .b {\n' +
      '    position: sticky;\n' +
      '  }\n' +
      '}'
  )
})

test('has disabled grid options by default', () => {
  let ap = autoprefixer({ overrideBrowserslist: ['Edge 12', 'IE 10'] })
  let input = read('grid')
  let output = read('grid.disabled')
  let result = postcss([ap]).process(input)
  equal(result.css, output)
})

test('has different outputs for different grid options', () => {
  function ap(gridValue) {
    return autoprefixer({
      grid: gridValue,
      overrideBrowserslist: ['Edge 12', 'IE 10']
    })
  }
  let input = read('grid-options')
  let outputAutoplace = read('grid-options.autoplace.out')
  let outputNoAutoplace = read('grid-options.no-autoplace.out')
  let outputDisabled = read('grid-options.disabled.out')

  let resultAutoplace = postcss([ap('autoplace')]).process(input).css
  let resultNoAutoplace = postcss([ap('no-autoplace')]).process(input).css
  let resultEnabled = postcss([ap(true)]).process(input).css
  let resultDisabled = postcss([ap(false)]).process(input).css

  // output for grid: 'autoplace'
  equal(resultAutoplace, outputAutoplace)
  // output for grid: 'no-autoplace'
  equal(resultNoAutoplace, outputNoAutoplace)
  // output for grid: true is the same as for 'no-autoplace'
  equal(resultEnabled, outputNoAutoplace)
  // output for grid: false
  equal(resultDisabled, outputDisabled)
})

test('has different outputs for different grid environment variables', () => {
  function ap(gridValue) {
    process.env.AUTOPREFIXER_GRID = gridValue
    return autoprefixer({ overrideBrowserslist: ['Edge 12', 'IE 10'] })
  }
  let input = read('grid-options')
  let outputAutoplace = read('grid-options.autoplace.out')
  let outputNoAutoplace = read('grid-options.no-autoplace.out')

  let resultAutoplace = postcss([ap('autoplace')]).process(input).css
  equal(resultAutoplace, outputAutoplace)

  let resultNoAutoplace = postcss([ap('no-autoplace')]).process(input).css
  equal(resultNoAutoplace, outputNoAutoplace)
})

test('has option to disable flexbox support', () => {
  let css = read('flexbox')
  let instance = autoprefixer({
    flexbox: false,
    overrideBrowserslist: ['IE 10']
  })
  let result = postcss([instance]).process(css)
  equal(result.css, css)
})

test('has option to disable 2009 flexbox support', () => {
  let ap = autoprefixer({
    flexbox: 'no-2009',
    overrideBrowserslist: ['Chrome > 19']
  })
  let css = 'a{flex:1;transition:flex}'
  let result = postcss([ap]).process(css)
  equal(
    result.css,
    'a{' +
      '-webkit-flex:1;flex:1;' +
      '-webkit-transition:-webkit-flex;transition:-webkit-flex;' +
      'transition:flex;transition:flex, -webkit-flex' +
      '}'
  )
})

test('returns inspect string', () => {
  match(
    autoprefixer({ overrideBrowserslist: ['chrome 25'] }).info(),
    /Browsers:\s+Chrome: 25/
  )
})

test('uses browserslist config in inspect', () => {
  let from = join(__dirname, 'cases/config')
  match(autoprefixer().info({ from }), /Browsers:\s+IE: 10/)
})

test('ignores unknown versions on request', () => {
  throws(() => {
    autoprefixer({ overrideBrowserslist: ['ie 100'] }).info()
  }, /Unknown version 100 of ie/)
  not.throws(() => {
    autoprefixer({
      ignoreUnknownVersions: true,
      overrideBrowserslist: ['ie 100']
    }).info()
  })
})

test('works with CSS Modules', () => {
  postcss([autoprefixer()]).process(':export { selectors: _1q6ho_2 }').css
})

test('ignores prefix IE filter', () => {
  check('filter')
})

test('supports webkit filters', () => {
  check('advanced-filter')
})

test('changes border image syntax', () => {
  check('border-image')
})

test('supports old Mozilla prefixes', () => {
  check('border-radius')
})

test('supports all flexbox syntaxes', () => {
  check('flexbox')
})

test('supports map flexbox props', () => {
  check('flex-rewrite')
})

test('supports all fullscreens', () => {
  check('fullscreen')
})

test('supports file-selector-button', () => {
  check('file-selector-button')
})

test('supports ::backdrop', () => {
  check('backdrop')
})

test('supports custom prefixes', () => {
  check('custom-prefix')
})

test('fixes break properties', () => {
  check('multicolumn')
})

test('does not add -moz- break properties for KaiOS', () => {
  let css = 'a { columns: 2; break-inside: avoid }'
  let plugin = autoprefixer({ overrideBrowserslist: ['KaiOS 2.5'] })
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { -moz-columns: 2; columns: 2; break-inside: avoid }'
  )
  css = 'a { -moz-column-break-inside: avoid; break-inside: avoid }'
  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { break-inside: avoid }'
  )
})

test('ignores some 3D transforms', () => {
  check('3d-transform')
})

test('supports background-size', () => {
  check('background-size')
})

test('supports background-clip', () => {
  check('background-clip')
})

test('supports logical properties', () => {
  check('logical')
})

test('supports appearance', () => {
  check('appearance')
})

test('supports all placeholders', () => {
  check('placeholder')
})

test('supports placeholder-shown', () => {
  check('placeholder-shown')
})

test('supports image-rendering', () => {
  check('image-rendering')
})

test('supports border-box mask', () => {
  check('mask-border')
})

test('supports mask-composite', () => {
  check('mask-composite')
})

test('ignores prefixes inside urls and custom property names', () => {
  let svg = `"data:image/svg+xml,<svg style='-ms-transform: none; -o-x: y'/>"`
  let values = [
    'url(logo-ms-teams.svg)',
    `url(${svg})`,
    'var(--a), var(--icon-ms-teams)'
  ]
  for (let value of values) {
    let result = postcss([
      autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
    ]).process(`a { mask-image: ${value} }`, { from: undefined })
    equal(
      result.css,
      `a { -webkit-mask-image: ${value}; mask-image: ${value} }`
    )
  }
})

test('supports mask-position-x and mask-position-y', () => {
  check('mask-position')
})

test('supports image-set()', () => {
  check('image-set')
})

test('prefixes transition properties regardless of case', () => {
  let plugin = autoprefixer({
    overrideBrowserslist: ['Chrome 20', 'Safari 6', 'Opera 12']
  })
  let css =
    'a { transition: TRANSFORM 1s } ' +
    'b { transition: 1s Transform } ' +
    'c { transition-property: TRANSFORM; transition-duration: 1s, 2s }'

  let result = postcss([plugin]).process(css, { from: undefined })
  equal(
    result.css,
    'a { -webkit-transition: -webkit-transform 1s; ' +
      'transition: -webkit-transform 1s; ' +
      '-o-transition: -o-transform 1s; ' +
      'transition: TRANSFORM 1s; ' +
      'transition: TRANSFORM 1s, -webkit-transform 1s, -o-transform 1s } ' +
      'b { -webkit-transition: 1s -webkit-transform; ' +
      'transition: 1s -webkit-transform; ' +
      '-o-transition: 1s -o-transform; ' +
      'transition: 1s Transform; ' +
      'transition: 1s Transform, 1s -webkit-transform, 1s -o-transform } ' +
      'c { -webkit-transition-property: -webkit-transform; ' +
      'transition-property: -webkit-transform; ' +
      '-o-transition-property: -o-transform; ' +
      'transition-property: TRANSFORM; ' +
      'transition-property: TRANSFORM, -webkit-transform, -o-transform; ' +
      '-webkit-transition-duration: 1s, 2s; ' +
      '-o-transition-duration: 1s, 2s; ' +
      'transition-duration: 1s, 2s }'
  )
  equal(result.warnings().length, 1)
})

test('prefixes a transition next to a custom property', () => {
  let processor = postcss([
    autoprefixer({ overrideBrowserslist: ['Safari 17.4'] })
  ])
  let cases = [
    ['transition', '--Progress 1s', 'backdrop-filter 2s'],
    ['transition-property', '--Progress', 'backdrop-filter']
  ]
  for (let [prop, custom, target] of cases) {
    let value = `${custom}, ${target}`
    let input = `a{${prop}:${value}}`
    let output =
      `a{${prop}:${custom}, -webkit-${target};${prop}:${value};` +
      `${prop}:${value}, -webkit-${target}}`
    equal(processor.process(input, { from: undefined }).css, output)
    equal(processor.process(output, { from: undefined }).css, output)
  }
})

test('finds transition property in any position', () => {
  let instance = autoprefixer({ overrideBrowserslist: ['Safari 6'] })
  let values = [
    '.3s PROP',
    '+.3s PROP',
    '1s ease PROP',
    '1s -.5s PROP',
    'ease-in-out 1s PROP',
    'cubic-bezier(0, 0, 1, 1) PROP 1s',
    'var(--time) PROP',
    'allow-discrete PROP 1s'
  ]
  for (let value of values) {
    let origin = value.replace('PROP', 'transform')
    let prefixed = value.replace('PROP', '-webkit-transform')
    equal(
      postcss([instance]).process(`a{transition:${origin}}`).css,
      `a{-webkit-transition:${prefixed};transition:${prefixed};` +
        `transition:${origin};transition:${origin}, ${prefixed}}`
    )
  }
})

test('removes outdated uppercase prefixed transition properties', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
  let css = 'a { transition: -WEBKIT-TRANSFORM 1s, TRANSFORM 1s }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { transition: TRANSFORM 1s }'
  )
})

test('prefixes display flex and grid values regardless of case', () => {
  let plugin = autoprefixer({
    grid: 'autoplace',
    overrideBrowserslist: ['Chrome 20', 'Firefox 20', 'IE 10']
  })
  let css =
    'a { display: FLEX } b { display: Inline-Flex } ' +
    'c { display: GRID } d { display: Inline-Grid }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: -webkit-box; display: -moz-box; display: -ms-flexbox; ' +
      'display: FLEX } ' +
      'b { display: -webkit-inline-box; display: -moz-inline-box; ' +
      'display: -ms-inline-flexbox; display: Inline-Flex } ' +
      'c { display: -ms-GRID; display: GRID } ' +
      'd { display: -ms-Inline-Grid; display: Inline-Grid }'
  )
})

test('removes outdated display values before an uppercase value', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Chrome 100'] })
  let css =
    'a { display: -webkit-box; display: -ms-flexbox; display: FLEX } ' +
    'b { display: -ms-grid; display: GRID }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: FLEX } b { display: GRID }'
  )
})

test('converts flexbox values for old specs regardless of case', () => {
  let plugin = autoprefixer({
    overrideBrowserslist: ['Chrome 20', 'Firefox 20', 'IE 10']
  })
  let css =
    'a { flex-direction: ROW-REVERSE } ' +
    'b { flex-flow: WRAP Row } ' +
    'c { flex-flow: WRAP } ' +
    'd { flex: NONE } ' +
    'e { justify-content: Space-Around } ' +
    'f { align-items: FLEX-START; align-self: Flex-End; ' +
    'align-content: SPACE-BETWEEN }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { -webkit-box-orient: horizontal; -webkit-box-direction: reverse; ' +
      '-moz-box-orient: horizontal; -moz-box-direction: reverse; ' +
      '-ms-flex-direction: ROW-REVERSE; flex-direction: ROW-REVERSE } ' +
      'b { -webkit-box-orient: horizontal; -webkit-box-direction: normal; ' +
      '-moz-box-orient: horizontal; -moz-box-direction: normal; ' +
      '-ms-flex-flow: WRAP Row; flex-flow: WRAP Row } ' +
      'c { -ms-flex-flow: WRAP; flex-flow: WRAP } ' +
      'd { -webkit-box-flex: 0; -moz-box-flex: 0; -ms-flex: NONE; ' +
      'flex: NONE } ' +
      'e { -ms-flex-pack: distribute; justify-content: Space-Around } ' +
      'f { -webkit-box-align: start; -moz-box-align: start; ' +
      '-ms-flex-align: start; align-items: FLEX-START; ' +
      '-ms-flex-item-align: end; align-self: Flex-End; ' +
      '-ms-flex-line-pack: justify; align-content: SPACE-BETWEEN }'
  )
})

test('converts hack values regardless of case', () => {
  let plugin = autoprefixer({
    overrideBrowserslist: ['IE 10', 'Chrome 50', 'Firefox 40', 'Safari 8']
  })
  let css =
    'a { overscroll-behavior: CONTAIN } ' +
    'b { image-rendering: PIXELATED } ' +
    'c { user-select: CONTAIN } ' +
    'd { user-select: ALL } ' +
    'e { text-decoration-skip-ink: AUTO } ' +
    'f { break-inside: AVOID-COLUMN; break-before: Avoid-Page }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { -ms-scroll-chaining: none; overscroll-behavior: CONTAIN } ' +
      'b { -ms-interpolation-mode: nearest-neighbor; ' +
      'image-rendering: -moz-crisp-edges; image-rendering: PIXELATED } ' +
      'c { -ms-user-select: element; user-select: CONTAIN } ' +
      'd { -webkit-user-select: ALL; -moz-user-select: ALL; ' +
      'user-select: ALL } ' +
      'e { -webkit-text-decoration-skip: ink; ' +
      'text-decoration-skip-ink: AUTO } ' +
      'f { -webkit-column-break-inside: avoid; break-inside: AVOID-COLUMN; ' +
      '-webkit-column-break-before: avoid; break-before: Avoid-Page }'
  )
})

test('converts writing-mode and mask-composite values regardless of case', () => {
  let plugin = autoprefixer({
    overrideBrowserslist: ['IE 10', 'Chrome 50', 'Firefox 40', 'Safari 8']
  })
  let css =
    'a { writing-mode: VERTICAL-RL; direction: RTL } ' +
    'b { writing-mode: Horizontal-TB } ' +
    'c { mask-composite: EXCLUDE } ' +
    'd { mask-composite: Intersect } ' +
    'e { mask-composite: SUBTRACT, ADD }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { -webkit-writing-mode: VERTICAL-RL; -ms-writing-mode: bt-rl; ' +
      'writing-mode: VERTICAL-RL; direction: RTL } ' +
      'b { -webkit-writing-mode: Horizontal-TB; -ms-writing-mode: lr-tb; ' +
      'writing-mode: Horizontal-TB } ' +
      'c { -webkit-mask-composite: xor; mask-composite: EXCLUDE } ' +
      'd { -webkit-mask-composite: source-in, xor; ' +
      'mask-composite: Intersect } ' +
      'e { -webkit-mask-composite: source-out, source-over; ' +
      'mask-composite: SUBTRACT, ADD }'
  )
})

test('ignores uppercase display grid and flex values when disabled', () => {
  let gridDisabled = autoprefixer({
    overrideBrowserslist: ['Chrome 25', 'Edge 12', 'IE 10']
  })
  let gridCss =
    'a { display: grid } b { display: GRID } ' +
    'c { display: inline-grid } d { display: INLINE-GRID }'
  equal(
    postcss([gridDisabled]).process(gridCss, { from: undefined }).css,
    gridCss
  )

  let gridSupports = autoprefixer({ overrideBrowserslist: ['Edge 12'] })
  let gridSupportsCss = '@supports (display: GRID) { a { display: GRID } }'
  equal(
    postcss([gridSupports]).process(gridSupportsCss, { from: undefined }).css,
    gridSupportsCss
  )

  let flexDisabled = autoprefixer({
    flexbox: false,
    overrideBrowserslist: ['Chrome 20', 'Chrome 28']
  })
  let flexCss =
    'a { display: flex } b { display: FLEX } ' +
    'c { display: inline-flex } d { display: INLINE-FLEX }'
  equal(
    postcss([flexDisabled]).process(flexCss, { from: undefined }).css,
    flexCss
  )

  let flexSupports = autoprefixer({
    flexbox: false,
    overrideBrowserslist: ['Chrome 28']
  })
  let flexSupportsCss = '@supports (display: FLEX) { a { display: FLEX } }'
  equal(
    postcss([flexSupports]).process(flexSupportsCss, { from: undefined }).css,
    flexSupportsCss
  )
})

test('prefixes uppercase grid display values as grid containers', () => {
  let plugin = autoprefixer({
    grid: true,
    overrideBrowserslist: ['IE 11', 'Chrome 25', 'Safari 6']
  })
  let css =
    'a { display: grid; align-self: flex-start } ' +
    'b { display: GRID; align-self: flex-start } ' +
    'c { display: grid; align-self: center } ' +
    'd { display: GRID; align-self: center }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: -ms-grid; display: grid; align-self: flex-start } ' +
      'b { display: -ms-GRID; display: GRID; align-self: flex-start } ' +
      'c { display: -ms-grid; display: grid; -ms-grid-row-align: center; ' +
      'align-self: center } ' +
      'd { display: -ms-GRID; display: GRID; ' +
      '-ms-grid-row-align: center; align-self: center }'
  )
})

test('skips grid alignment prefixes for uppercase flex and baseline values', () => {
  let plugin = autoprefixer({ grid: true, overrideBrowserslist: ['ie 11'] })
  let css =
    'a { display: GRID; justify-self: FLEX-START; align-self: FLEX-END } ' +
    'b { display: GRID; justify-self: BASELINE; align-self: BASELINE }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: -ms-GRID; display: GRID; justify-self: FLEX-START; ' +
      'align-self: FLEX-END } ' +
      'b { display: -ms-GRID; display: GRID; justify-self: BASELINE; ' +
      'align-self: BASELINE }'
  )
})

test('translates uppercase grid-row, grid-column and grid-area spans', () => {
  let plugin = autoprefixer({ grid: true, overrideBrowserslist: ['ie 11'] })
  let css =
    'a { display: grid; grid-template-columns: 1fr 1fr; ' +
    'grid-row: 1 / SPAN 2 } ' +
    'b { display: grid; grid-template-columns: 1fr 1fr; ' +
    'grid-row: SPAN 2 / 4 } ' +
    'c { display: grid; grid-template-columns: 1fr 1fr; ' +
    'grid-column: 2 / SPAN 2 } ' +
    'd { display: grid; grid-template-columns: 1fr 1fr; ' +
    'grid-area: 1 / 2 / 1 / SPAN 4 }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: -ms-grid; display: grid; -ms-grid-columns: 1fr 1fr; ' +
      'grid-template-columns: 1fr 1fr; -ms-grid-row: 1; ' +
      '-ms-grid-row-span: 2; grid-row: 1 / SPAN 2 } ' +
      'b { display: -ms-grid; display: grid; -ms-grid-columns: 1fr 1fr; ' +
      'grid-template-columns: 1fr 1fr; -ms-grid-row: 2; ' +
      '-ms-grid-row-span: 2; grid-row: SPAN 2 / 4 } ' +
      'c { display: -ms-grid; display: grid; -ms-grid-columns: 1fr 1fr; ' +
      'grid-template-columns: 1fr 1fr; -ms-grid-column: 2; ' +
      '-ms-grid-column-span: 2; grid-column: 2 / SPAN 2 } ' +
      'd { display: -ms-grid; display: grid; -ms-grid-columns: 1fr 1fr; ' +
      'grid-template-columns: 1fr 1fr; -ms-grid-row: 1; ' +
      '-ms-grid-column: 2; -ms-grid-column-span: 4; ' +
      'grid-area: 1 / 2 / 1 / SPAN 4 }'
  )
})

test('handles uppercase span on grid start and end properties', () => {
  let plugin = autoprefixer({ grid: true, overrideBrowserslist: ['ie 11'] })
  let css =
    'a { display: grid; grid-row-start: 1; grid-row-end: SPAN 2 } ' +
    'b { display: grid; grid-column-start: 1; grid-column-end: SPAN 3 } ' +
    'c { display: grid; grid-row-start: SPAN 2 } ' +
    'd { display: grid; grid-row: SPAN 2 }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    'a { display: -ms-grid; display: grid; -ms-grid-row: 1; ' +
      'grid-row-start: 1; -ms-grid-row-span: 2; grid-row-end: SPAN 2 } ' +
      'b { display: -ms-grid; display: grid; -ms-grid-column: 1; ' +
      'grid-column-start: 1; -ms-grid-column-span: 3; ' +
      'grid-column-end: SPAN 3 } ' +
      'c { display: -ms-grid; display: grid; grid-row-start: SPAN 2 } ' +
      'd { display: -ms-grid; display: grid; -ms-grid-row-span: 2; ' +
      'grid-row: SPAN 2 }'
  )

  let area = postcss([plugin]).process(
    'a { display: grid; grid-template-columns: 1fr 1fr; ' +
      'grid-area: 1 / 2 / 1 / span 4; grid-row-start: SPAN 2 }',
    { from: undefined }
  )
  equal(area.warnings().length, 0)
})

test('warns on uppercase grid keywords', () => {
  let plugin = autoprefixer({ grid: true, overrideBrowserslist: ['ie 11'] })
  let input = `a {
  display: grid;
  grid-template-rows: 1fr;
  grid-template-columns: 1fr;
  grid-auto-flow: DENSE;
}
b {
  display: grid;
  grid-template-columns: repeat(AUTO-FIT, minmax(100px, 1fr));
}
c {
  display: grid;
  grid-template-columns: repeat(AUTO-FILL, minmax(100px, 1fr));
}
d {
  display: GRID;
  align-items: center;
}
e {
  display: INLINE-GRID;
  justify-content: center;
}
f {
  display: CONTENTS;
  grid-template-columns: 1fr;
}
g {
  display: grid;
  grid-template-columns: SUBGRID;
}`
  let result = postcss([plugin]).process(input, { from: undefined })

  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:5:3: grid-auto-flow: dense is not ' +
        'supported by IE',
      'autoprefixer: <css input>:9:33: auto-fit value is not supported by IE',
      'autoprefixer: <css input>:13:33: auto-fill value is not supported by ' +
        'IE',
      'autoprefixer: <css input>:17:3: IE does not support align-items on ' +
        'grid containers. Try using align-self on child elements instead: ' +
        'd > * { align-self: center }',
      'autoprefixer: <css input>:21:3: IE does not support justify-content ' +
        'on grid containers',
      'autoprefixer: <css input>:24:3: Please do not use display: contents; ' +
        'if you have grid setting enabled',
      'autoprefixer: <css input>:29:3: IE does not support subgrid'
    ]
  )
  not.match(result.css, /-ms-grid-columns: \(minmax/)
})

test('autoplaces grid items for uppercase column auto-flow', () => {
  let plugin = autoprefixer({
    grid: 'autoplace',
    overrideBrowserslist: ['ie 11']
  })
  let css =
    '.g { display: grid; grid-template-rows: 50px 50px; ' +
    'grid-template-columns: 100px 100px; grid-auto-flow: COLUMN }'

  equal(
    postcss([plugin]).process(css, { from: undefined }).css,
    '.g { display: -ms-grid; display: grid; -ms-grid-rows: 50px 50px; ' +
      'grid-template-rows: 50px 50px; -ms-grid-columns: 100px 100px; ' +
      'grid-template-columns: 100px 100px; grid-auto-flow: COLUMN }' +
      '.g > *:nth-child(1) { -ms-grid-row: 1; -ms-grid-column: 1 }' +
      '.g > *:nth-child(2) { -ms-grid-row: 2; -ms-grid-column: 1 }' +
      '.g > *:nth-child(3) { -ms-grid-row: 1; -ms-grid-column: 2 }' +
      '.g > *:nth-child(4) { -ms-grid-row: 2; -ms-grid-column: 2 }'
  )
})

test('detects uppercase grid auto values in @supports', () => {
  let plugin = autoprefixer({ grid: true, overrideBrowserslist: ['ie 11'] })
  let css =
    '@supports (grid-template-columns: repeat(AUTO-FIT, 1fr)) ' +
    '{ a { grid-template-columns: 1fr } }'

  equal(postcss([plugin]).process(css, { from: undefined }).css, css)
})

test('supports case-insensitive grid values', () => {
  check('grid-case')
})

test('prefixes image-set functions regardless of case on repeated calls', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Safari 9'] })

  for (let name of ['IMAGE-SET', 'Image-Set']) {
    let css = `a { background-image: ${name}(url(Logo.PNG) 1x) }`
    let expected =
      `a { background-image: -webkit-${name}(url(Logo.PNG) 1x); ` +
      `background-image: ${name}(url(Logo.PNG) 1x) }`

    equal(postcss([plugin]).process(css, { from: undefined }).css, expected)
    equal(postcss([plugin]).process(css, { from: undefined }).css, expected)
  }
})

test('does not prefix image-set names inside strings or URLs', () => {
  let plugin = autoprefixer({ overrideBrowserslist: ['Safari 9'] })
  let css =
    'a { content: "IMAGE-SET(foo 1x)"; ' +
    'background-image: url("Image-Set(Logo.PNG)") }'

  equal(postcss([plugin]).process(css, { from: undefined }).css, css)
})

test('supports writing-mode', () => {
  check('writing-mode')
})

test('supports cross-fade()', () => {
  check('cross-fade')
})

test('reads only a leading cross-fade() percentage', () => {
  let cases = [
    ['cross-fade(+25% url(a.png), url(b.png))', 'url(a.png), url(b.png), 75%'],
    ['cross-fade(1e1% url(a.png), url(b.png))', 'url(a.png), url(b.png), 90%'],
    ['cross-fade(25%url(a.png),url(b.png))', 'url(a.png),url(b.png), 75%'],
    ['cross-fade(var(--images))', 'var(--images), 0.5'],
    ['cross-fade(25% var(--images))', 'var(--images), 75%']
  ]
  for (let [value, args] of cases) {
    let input = `a { -webkit-mask-image: ${value}; }`
    let result = postcss([compiler]).process(input)

    equal(result.css, `a { -webkit-mask-image: -webkit-cross-fade(${args}); }`)
  }
})

test('moves cross-fade() percentages next to images to the end', () => {
  let cases = [
    ['cross-fade(url(a.png) 25%, url(b.png))', 'url(a.png), url(b.png), 75%'],
    ['cross-fade(url(a.png) 0%, url(b.png))', 'url(a.png), url(b.png), 100%'],
    ['cross-fade(url(a.png), url(b.png) 75%)', 'url(a.png), url(b.png), 75%'],
    ['cross-fade(url(a.png), 75% url(b.png))', 'url(a.png), url(b.png), 75%'],
    ['cross-fade(url(a.png), url(b.png) .41)', 'url(a.png), url(b.png), .41'],
    [
      'cross-fade(25% url(a.png), url(b.png) 75%)',
      'url(a.png), url(b.png), 75%'
    ],
    [
      'cross-fade(url(a.png) /* a */ 25%, url(b.png))',
      'url(a.png) /* a */, url(b.png), 75%'
    ]
  ]
  for (let [value, args] of cases) {
    let input = `a { -webkit-mask-image: ${value}; }`
    let result = postcss([compiler]).process(input)

    equal(result.css, `a { -webkit-mask-image: -webkit-cross-fade(${args}); }`)
  }
})

test('ignores modern direction', () => {
  check('animation')
})

test('supports overscroll-behavior', () => {
  check('overscroll-behavior')
})

test('warns on different overscroll-behavior values for each axis', () => {
  let result = postcss([overscroller]).process(
    'a { overscroll-behavior: auto contain }',
    { from: undefined }
  )
  equal(result.css, 'a { overscroll-behavior: auto contain }')
  equal(
    result.warnings().map(i => i.text),
    [
      '-ms-scroll-chaining does not support different ' +
        'overscroll-behavior values for each axis'
    ]
  )
})

test('supports print-color-adjust', () => {
  let input = read('print-color-adjust')
  let output = read('print-color-adjust.out')
  let result = postcss([prefixer('print-color-adjust')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:2:3: Replace color-adjust ' +
        'to print-color-adjust. The color-adjust shorthand ' +
        'is currently deprecated.'
    ]
  )
})

test('supports backdrop-filter', () => {
  check('backdrop-filter')
})

test('supports initial-letter', () => {
  check('initial-letter')
})

test('supports user-select hack for IE', () => {
  check('user-select')
})

test('supports appearance for IE', () => {
  let instance = autoprefixer({ overrideBrowserslist: 'Edge 15' })
  let result = postcss([instance]).process('a { appearance: none }')
  equal(result.css, 'a { -webkit-appearance: none; appearance: none }')
})

test('changes angle in gradient', () => {
  let input = read('gradient')
  let output = read('gradient.out')
  let result = postcss([prefixer('gradient')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:18:3: Gradient has outdated direction ' +
        'syntax. New syntax is like `closest-side at 0 0` instead of ' +
        '`0 0, closest-side`.',
      'autoprefixer: <css input>:38:3: Gradient has outdated direction ' +
        'syntax. New syntax is like `to left` instead of `right`.',
      'autoprefixer: <css input>:100:3: Gradient has outdated ' +
        'direction syntax. Replace `cover` to `farthest-corner`.',
      'autoprefixer: <css input>:104:3: Gradient has outdated ' +
        'direction syntax. Replace `contain` to `closest-side`.'
    ]
  )

  check('gradient-fix')
})

test('handles uppercase gradient keywords and units', () => {
  let process = value =>
    postcss([gradienter]).process('a { background: ' + value + ' }').css
  let cases = [
    [
      'linear-gradient(TO RIGHT, red, blue)',
      'linear-gradient(to right, red, blue)'
    ],
    ['linear-gradient(90DEG, red, blue)', 'linear-gradient(90deg, red, blue)'],
    [
      'linear-gradient(0.25TURN, red, blue)',
      'linear-gradient(0.25turn, red, blue)'
    ],
    [
      'LINEAR-GRADIENT(to right, red, blue)',
      'linear-gradient(to right, red, blue)'
    ],
    [
      'radial-gradient(circle AT top left, red, blue)',
      'radial-gradient(circle at top left, red, blue)'
    ]
  ]
  for (let [upper, lower] of cases) {
    equal(process(upper).toLowerCase(), process(lower))
  }
  equal(
    process('linear-gradient(90DEG, red, blue)'),
    'a { background: -webkit-gradient(linear, left top, right top, ' +
      'from(red), to(blue)); background: -webkit-linear-gradient(left, red, ' +
      'blue); background: -o-linear-gradient(left, red, blue); ' +
      'background: linear-gradient(90DEG, red, blue) }'
  )
})

test('skips old webkit gradient for CSS variables', () => {
  let input = 'a { background: linear-gradient(var(--direction), red, blue); }'
  let result = postcss([gradienter]).process(input)

  // Should not generate -webkit-gradient() when CSS variables are present
  equal(result.css.includes('-webkit-gradient('), false)
  // Should still generate -webkit-linear-gradient()
  equal(result.css.includes('-webkit-linear-gradient('), true)
})

test('adds missing positions to old webkit color stops', () => {
  function old(stops) {
    let css = `a { background: linear-gradient(${stops}) }`
    let result = postcss([gradienter]).process(css).css
    let found = result.match(
      /-webkit-gradient\(linear, left top, left bottom, (.*?)\);/
    )
    return found && found[1]
  }

  equal(old('red, lime, blue'), 'from(red), color-stop(50%, lime), to(blue)')
  equal(
    old('red, lime, white, blue'),
    'from(red), color-stop(33.333%, lime), color-stop(66.667%, white), to(blue)'
  )
  equal(
    old('red 20%, lime, white 60%, black, blue'),
    'color-stop(20%, red), color-stop(40%, lime), color-stop(60%, white), ' +
      'color-stop(80%, black), to(blue)'
  )
  equal(
    old('red 0, rgba(0, 0, 0, .5), blue 90%'),
    'color-stop(0, red), color-stop(45%, rgba(0, 0, 0, .5)), color-stop(90%, blue)'
  )
  // Position can't be calculated
  equal(old('red, lime, blue 10em'), null)
  equal(old('red 1em, lime, blue'), null)
  equal(old('red, lime, blue calc(100% - 1em)'), null)
})

test('skips old webkit gradients with color hints', () => {
  let values = [
    'linear-gradient(red 10%, 30%, blue 90%)',
    'linear-gradient(to top, red 10%, 30%, blue 90%)',
    'linear-gradient(red, 0, blue)',
    'linear-gradient(red, 2em, blue)',
    'linear-gradient(red, calc(20% + 10%), blue)',
    'linear-gradient(red, min(20%, 30%), blue)',
    'linear-gradient(red, max(20%, 30%), blue)',
    'linear-gradient(red, clamp(20%, 30%, 40%), blue)',
    'linear-gradient(red, /* hint */ 30% /* end */, blue)'
  ]
  for (let value of values) {
    let input = `a { background: ${value}; }`
    let result = postcss([gradienter]).process(input)

    equal(result.css.includes('-webkit-gradient('), false)
    equal(result.css.includes('-webkit-linear-gradient('), false)
    equal(result.css.includes(value), true)
  }
})

test('keeps old webkit gradients with ordinary color stops', () => {
  let input =
    'a { background: linear-gradient(to top, rgba(0,0,0,0.5) 10%, ' +
    'hsl(0,50%,50%) 30%, blue 90%); }'
  let result = postcss([gradienter]).process(input)

  equal(
    result.root.first.first.value,
    '-webkit-gradient(linear, left bottom, left top, ' +
      'color-stop(10%, rgba(0,0,0,0.5)), ' +
      'color-stop(30%, hsl(0,50%,50%)), color-stop(90%, blue))'
  )
})

test('splits color stops with two positions in prefixed gradients', () => {
  let instance = autoprefixer({
    overrideBrowserslist: ['Chrome 5', 'Chrome 25', 'Firefox 15'],
    cascade: false
  })
  let cases = [
    [
      'linear-gradient(to right, red 0 50%, rgba(0, 0, 0, 0.5) 50% 100%)',
      '-webkit-gradient(linear, left top, right top, color-stop(0, red), ' +
        'color-stop(50%, red), color-stop(50%, rgba(0, 0, 0, 0.5)), ' +
        'to(rgba(0, 0, 0, 0.5)))',
      '-webkit-linear-gradient(left, red 0, red 50%, ' +
        'rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.5) 100%)',
      '-moz-linear-gradient(left, red 0, red 50%, ' +
        'rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.5) 100%)'
    ],
    [
      'repeating-linear-gradient(red 0 10px, blue 10px calc(10px + 1em))',
      '-webkit-repeating-linear-gradient(red 0, red 10px, blue 10px, ' +
        'blue -webkit-calc(10px + 1em))',
      '-moz-repeating-linear-gradient(red 0, red 10px, blue 10px, ' +
        'blue -moz-calc(10px + 1em))'
    ],
    [
      'radial-gradient(ellipse 10px 20px at top, red 0 10%, blue)',
      '-webkit-radial-gradient(top, ellipse 10px 20px, red 0, red 10%, blue)',
      '-moz-radial-gradient(top, ellipse 10px 20px, red 0, red 10%, blue)'
    ],
    [
      'radial-gradient(ellipse 10px 20px, red, blue)',
      '-webkit-radial-gradient(ellipse 10px 20px, red, blue)',
      '-moz-radial-gradient(ellipse 10px 20px, red, blue)'
    ]
  ]
  for (let [value, ...prefixed] of cases) {
    let input = `a { background: ${value} }`
    let result = postcss([instance]).process(input, { from: undefined })

    equal(
      result.root.first.nodes.map(i => i.value),
      [...prefixed, value]
    )
  }
})

test('skips old webkit gradients when a background layer has a color hint', () => {
  let values = [
    'linear-gradient(red, blue), linear-gradient(red, 30%, blue)',
    'linear-gradient(red, 30%, blue), linear-gradient(red, blue)'
  ]
  for (let value of values) {
    let input = `a { background: ${value}; }`
    let result = postcss([gradienter]).process(input)

    equal(result.css.includes('-webkit-gradient('), false)
    equal(result.css.includes(value), true)
    equal(result.css.includes('-webkit-linear-gradient('), false)
  }
})

test('warns about color hints in old webkit gradients', () => {
  let values = [
    'linear-gradient(red 10%, 30%, blue 90%)',
    'linear-gradient(red, calc(20% + 10%), blue)',
    'linear-gradient(red, blue), linear-gradient(red, 30%, blue)'
  ]
  for (let value of values) {
    let input = `a { background: ${value} }`
    let result = postcss([gradienter]).process(input)

    equal(
      result.warnings().map(i => i.toString()),
      [
        'autoprefixer: <css input>:1:5: Gradient color hints are not ' +
          'supported by old WebKit'
      ]
    )
  }
})

test('does not warn about gradients without color hints', () => {
  let values = [
    'linear-gradient(red, blue)',
    'linear-gradient(to top, red 10%, blue 90%)',
    'linear-gradient(red, var(--middle), blue)'
  ]
  for (let value of values) {
    let input = `a { background: ${value} }`
    let result = postcss([gradienter]).process(input)

    equal(result.warnings().length, 0)
  }
})

test('warns about color hints in prefixed webkit gradients', () => {
  let instance = autoprefixer({ overrideBrowserslist: ['Chrome 25'] })
  let input = 'a { background: linear-gradient(red, 30%, blue) }'
  let result = postcss([instance]).process(input)

  equal(result.css.includes('-webkit-linear-gradient('), false)
  equal(result.warnings().length, 1)
})

test('does not throw on empty or malformed gradient arguments', () => {
  let inputs = [
    'a { background-image: linear-gradient() }',
    'a { background-image: radial-gradient() }',
    'a { background-image: repeating-linear-gradient() }',
    'a { background-image: repeating-radial-gradient() }',
    'a { background-image: linear-gradient(red,) }',
    'a { background-image: linear-gradient(,red) }',
    'a { background-image: linear-gradient(red,,blue) }',
    'a { background-image: linear-gradient(to right, red,) }'
  ]
  for (let input of inputs) {
    // Would throw an uncaught TypeError before the empty-argument guards
    let result = postcss([gradienter]).process(input, { from: undefined })
    type(result.css, 'string')
  }
})

test('does not throw on empty flex and transition values', () => {
  let oldBrowsers = autoprefixer({
    overrideBrowserslist: ['Safari 6', 'Firefox 20', 'IE 10']
  })
  let inputs = [
    'a { flex: }',
    'a { flex: !important }',
    'a { transition: , }',
    'a { transition: / }',
    'a { transition-property: , }'
  ]
  for (let input of inputs) {
    // Would throw an uncaught TypeError before the empty-value guards
    let result = postcss([oldBrowsers]).process(input, { from: undefined })
    type(result.css, 'string')
  }
})

test('warns on old flexbox display', () => {
  let result = postcss([flexboxer]).process('a{ display: box; }')
  equal(result.css, 'a{ display: box; }')
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:1:4: You should write display: flex ' +
        'by final spec instead of display: box'
    ]
  )
})

test('supports intrinsic sizing', () => {
  let input = read('intrinsic')
  let output = read('intrinsic.out')
  let result = postcss([prefixer('intrinsic')]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:15:3: Replace fill to stretch, ' +
        'because spec had been changed',
      'autoprefixer: <css input>:19:3: Replace fill-available ' +
        'to stretch, because spec had been changed'
    ]
  )
})

test('supports text-emphasis', () => {
  let input = read('text-emphasis-position')
  let output = read('text-emphasis-position.out')
  let instance = prefixer('text-emphasis-position')
  let result = postcss([instance]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:14:3: You should use 2 values ' +
        'for text-emphasis-position For example, `under left` ' +
        'instead of just `under`.'
    ]
  )
})

test('supports grid layout', () => {
  let input = read('grid')
  let output = read('grid.out')
  let instance = prefixer('grid')
  let result = postcss([instance]).process(input)

  equal(result.css, output)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:3:3: Autoplacement does not work ' +
        'without grid-template-rows property',
      'autoprefixer: <css input>:12:3: Autoplacement does not work ' +
        'without grid-template-columns property',
      'autoprefixer: <css input>:36:3: Can not prefix grid-column-end ' +
        '(grid-column-start is not found)',
      'autoprefixer: <css input>:37:3: IE does not support subgrid',
      'autoprefixer: <css input>:39:3: Can not implement grid-gap ' +
        'without grid-template-columns',
      'autoprefixer: <css input>:39:3: Can not find grid areas: ' +
        'head, nav, main, foot',
      'autoprefixer: <css input>:57:3: Can not implement grid-gap ' +
        'without grid-template-columns',
      'autoprefixer: <css input>:57:3: Can not find grid areas: a',
      'autoprefixer: <css input>:65:3: Can not implement grid-gap ' +
        'without grid-template-columns',
      'autoprefixer: <css input>:65:3: Can not find grid areas: b',
      'autoprefixer: <css input>:73:3: Can not find grid areas: c',
      'autoprefixer: <css input>:81:3: Can not find grid areas: d',
      'autoprefixer: <css input>:116:3: grid-column-span is not part ' +
        'of final Grid Layout. Use grid-column.',
      'autoprefixer: <css input>:117:3: grid-row-span is not part ' +
        'of final Grid Layout. Use grid-row.',
      'autoprefixer: <css input>:118:3: grid-auto-columns is not ' +
        'supported by IE',
      'autoprefixer: <css input>:119:3: grid-auto-rows is not ' +
        'supported by IE',
      'autoprefixer: <css input>:121:33: auto-fill value is not ' +
        'supported by IE',
      'autoprefixer: <css input>:122:30: auto-fit value is not ' +
        'supported by IE',
      'autoprefixer: <css input>:138:3: Please do not use ' +
        'display: contents; if you have grid setting enabled',
      'autoprefixer: <css input>:142:3: IE does not support align-items ' +
        'on grid containers. Try using align-self on child elements instead: ' +
        '.warn_ie_align > * { align-self: center }',
      'autoprefixer: <css input>:147:3: IE does not support justify-items ' +
        'on grid containers. Try using justify-self on child elements ' +
        'instead: .warn_ie_justify > * { justify-self: center }',
      'autoprefixer: <css input>:152:3: IE does not support justify-content ' +
        'on grid containers',
      'autoprefixer: <css input>:157:3: IE does not support place-items ' +
        'on grid containers. Try using place-self on child elements ' +
        'instead: .warn_place_items > * { place-self: start end }',
      'autoprefixer: <css input>:181:3: grid-auto-flow is not supported by IE',
      'autoprefixer: <css input>:203:26: Autoprefixer currently does not ' +
        'support line names. Try using grid-template-areas instead.'
    ]
  )

  let input2 = read('grid-template')
  let output2 = read('grid-template.out')
  let instance2 = prefixer('grid-template')
  let result2 = postcss([instance2]).process(input2)
  equal(result2.css, output2)
})

test('skips grid end prefixes without a start', () => {
  let input = 'a { grid-column-end: 3; grid-row-end: 4 }'
  let result = postcss([prefixer('grid')]).process(input)

  equal(result.css, input)
  equal(
    result.warnings().map(i => i.text),
    [
      'Can not prefix grid-column-end (grid-column-start is not found)',
      'Can not prefix grid-row-end (grid-row-start is not found)'
    ]
  )
})

test('supports grid autoplacement', () => {
  let input = read('grid-autoplacement')
  let output = read('grid-autoplacement.out')
  let instance = prefixer('grid')
  let result = postcss([instance]).process(input)
  equal(result.css, output)

  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:47:3: grid-auto-flow: dense ' +
        'is not supported by IE',
      'autoprefixer: <css input>:48:3: Autoplacement does not work ' +
        'without grid-template-rows property',
      'autoprefixer: <css input>:53:3: grid-auto-flow works only if grid-temp' +
        'late-rows and grid-template-columns are present in the same rule',
      'autoprefixer: <css input>:60:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used',
      'autoprefixer: <css input>:64:3: Autoplacement does not work ' +
        'without grid-template-rows property',
      'autoprefixer: <css input>:65:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used or both rows and columns have been ' +
        'declared and cells have not been ' +
        'manually placed inside the explicit grid'
    ]
  )
})

test('warns on unsupported grid gap longhands', () => {
  let input = read('grid-gap-warning')
  let output = read('grid-gap-warning.out')
  let result = postcss([prefixer('grid')]).process(input)
  equal(result.css, output)

  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:5:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used',
      'autoprefixer: <css input>:6:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used',
      'autoprefixer: <css input>:11:3: Autoplacement does not work ' +
        'without grid-template-rows property',
      'autoprefixer: <css input>:12:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used or both rows and columns have been ' +
        'declared and cells have not been ' +
        'manually placed inside the explicit grid',
      'autoprefixer: <css input>:13:3: grid-gap only works if grid-temp' +
        'late(-areas) is being used or both rows and columns have been ' +
        'declared and cells have not been ' +
        'manually placed inside the explicit grid'
    ]
  )
})

test('shows Grid warnings only for IE', () => {
  let input = 'a { grid-template-rows: repeat(auto-fit, 1px) }'
  let instance = autoprefixer({
    grid: true,
    overrideBrowserslist: 'chrome 27'
  })
  let result = postcss([instance]).process(input)
  equal(result.warnings().length, 0)
})

test('warns if rule has both grid-area and grid-(row|column) decls', () => {
  let input = read('grid-area')
  let instance = prefixer('grid-area')
  let result = postcss([instance]).process(input)
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:28:3: You already have a grid-area ' +
        'declaration present in the rule. You should use either ' +
        'grid-area or grid-row, not both',
      'autoprefixer: <css input>:29:3: You already have a grid-area ' +
        'declaration present in the rule. You should use either ' +
        'grid-area or grid-column, not both',
      'autoprefixer: <css input>:34:3: You already have a grid-area ' +
        'declaration present in the rule. You should use either ' +
        'grid-area or grid-column, not both'
    ]
  )
})

test('warns if rule with grid-area has no parent with grid-template', () => {
  let input = read('grid-template-areas')
  let instance = prefixer('grid-area')
  let result = postcss([instance]).process(input)

  equal(
    result
      .warnings()
      .map(i => i.toString())
      .filter(str => str.includes('grid-template')),
    [
      'autoprefixer: <css input>:144:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .uncle',
      'autoprefixer: <css input>:149:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .uncle',
      'autoprefixer: <css input>:154:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .grand-parent .uncle-second',
      'autoprefixer: <css input>:159:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .grand-parent .uncle-second',
      'autoprefixer: <css input>:164:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .grand-parent .father.uncle',
      'autoprefixer: <css input>:169:3: Autoprefixer cannot find ' +
        'a grid-template containing the duplicate grid-area ' +
        '"child" with full selector matching: .grand-parent.uncle .father'
    ]
  )
})

test('should preserve @media rules with grid-area', () => {
  let input = read('grid-area-media-sequence')
  let output = read('grid-area-media-sequence.out')
  let instance = prefixer('grid-area')
  let result = postcss([instance]).process(input)
  equal(result.css, output)
})

test('scopes duplicate grid areas introduced in a media query', () => {
  check('grid-area-media-duplicate', grider)
})

test('checks new areas against other grids regardless of rule order', () => {
  let input = `
    .grid { grid-template-areas: "a"; }
    .alt { grid-template-areas: "a"; }
    @media (min-width: 600px) {
      .alt { grid-template-areas: "b a c"; }
      .grid { grid-template-areas: "a b"; }
    }
    @media (min-width: 900px) {
      .alt { grid-template-areas: "c b a"; }
    }
    .main { grid-area: a; }
    .shared { grid-area: b; }
    .unique { grid-area: c; }
  `
  let result = postcss([grider]).process(input)
  let selectors = []
  result.root.walkDecls('-ms-grid-column', decl => {
    if (!decl.parent.selector.includes('.main')) {
      selectors.push(decl.parent.selector)
    }
  })
  equal(selectors, [
    '.alt > .shared',
    '.shared',
    '.unique',
    '.alt > .shared',
    '.unique'
  ])
})

test('should merge complex duplicate grid-area rules successfully', () => {
  let input = read('grid-areas-duplicate-complex')
  let output = read('grid-areas-duplicate-complex.out')
  let instance = prefixer('grid-area')
  let result = postcss([instance]).process(input)
  equal(result.css, output)
})

test('resets grid-area spans when overriding a broader area', () => {
  let input = `/* autoprefixer grid: autoplace */
body {
  display: grid;
  grid-template:
    "other other"
    "one two";
}

body > * {
  grid-area: other;
}

body > .one {
  grid-area: one;
}

body > .two {
  grid-area: two;
}`
  let output = `/* autoprefixer grid: autoplace */
body {
  display: -ms-grid;
  display: grid;
  -ms-grid-rows: auto;
  grid-template:
    "other other"
    "one two";
}

body > * {
  -ms-grid-row: 1;
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-area: other;
}

body > .one {
  -ms-grid-row: 2;
  -ms-grid-column: 1;
  -ms-grid-column-span: 1;
  grid-area: one;
}

body > .two {
  -ms-grid-row: 2;
  -ms-grid-column: 2;
  -ms-grid-column-span: 1;
  grid-area: two;
}`
  let result = postcss([prefixer('grid-area')]).process(input)
  equal(result.css, output)
})

test('sets source for grid nodes', () => {
  for (let name of [
    'grid-template-areas',
    'grid-media-rules',
    'grid-autoplacement'
  ]) {
    let result = postcss([prefixer('grid')]).process(read(name), {
      from: name + '.css',
      map: { inline: false }
    })
    equal(result.map.toJSON().sources, [name + '.css'])
  }
})

test('ignores values for CSS3PIE props', () => {
  let css = read('pie')
  equal(postcss([compiler]).process(css).css, css)
})

test('add prefix for backface-visibility for Safari 9', () => {
  let input = 'a{ backface-visibility: hidden; transform-style: preserve-3d }'
  let ap = autoprefixer({
    flexbox: false,
    overrideBrowserslist: ['Safari 9']
  })
  equal(
    postcss([ap]).process(input).css,
    'a{ ' +
      '-webkit-backface-visibility: hidden; ' +
      'backface-visibility: hidden; ' +
      'transform-style: preserve-3d }'
  )
})

test('supports text-decoration', () => {
  let input = read('text-decoration')
  let output = read('text-decoration.out')
  let instance = prefixer('text-decoration')
  let result = postcss([instance]).process(input)

  equal(universalizer(result.css), universalizer(output))
  equal(
    result.warnings().map(i => i.toString()),
    [
      'autoprefixer: <css input>:32:3: Replace text-decoration-skip: ink ' +
        'to text-decoration-skip-ink: auto, because spec had been changed'
    ]
  )
})

test('supports text-decoration shorthand', () => {
  let input = read('text-decoration')
  let output = read('text-decoration.shorthand.out')
  let instance = prefixer('text-decoration-shorthand')
  let result = postcss([instance]).process(input)

  equal(universalizer(result.css), universalizer(output))
})

test('supports -webkit-line-clamp', () => {
  let input = read('webkit-line-clamp')
  let output = read('webkit-line-clamp.out')
  let result = postcss([cleaner]).process(input)

  equal(universalizer(result.css), universalizer(output))
  equal(result.warnings().length, 0)
})

test('supports latest Firefox stretch', () => {
  let input = read('intrinsic')
  let output = read('intrinsic.ff')
  let result = postcss([
    autoprefixer({ overrideBrowserslist: 'firefox 90' })
  ]).process(input)
  equal(result.css, output)
  equal(result.warnings().length, 2)
})

test.run()
