let postcss = require('postcss')
let { parse } = postcss
let autoprefixer = require('../lib/autoprefixer')
let { test } = require('uvu')
let { equal } = require('uvu/assert')

let AtRule = require('../lib/at-rule')

test('adds prefixes', () => {
  let keyframes = new AtRule('@keyframes', ['-moz-', '-ms-'])

  let css = parse('@-moz-keyframes b {} @-ms-keyframes a {} @keyframes a {}')
  keyframes.process(css.last)
  equal(
    css.toString(),
    '@-moz-keyframes b {} ' +
      '@-ms-keyframes a {} ' +
      '@-moz-keyframes a {} ' +
      '@keyframes a {}'
  )
})

test('prefixes at-rules regardless of name case', async () => {
  let run = async (css, browsers) => {
    let result = await postcss([
      autoprefixer({ overrideBrowserslist: browsers })
    ]).process(css, { from: undefined })
    return result.css
  }

  equal(
    await run('@KEYFRAMES spin { to { opacity: 1 } }', 'safari 8'),
    '@-webkit-keyframes spin { to { opacity: 1 } } ' +
      '@KEYFRAMES spin { to { opacity: 1 } }'
  )
  equal(
    await run(
      '@SUPPORTS (position: sticky) { a { position: sticky } }',
      'safari 12'
    ),
    '@SUPPORTS ((position: -webkit-sticky) or (position: sticky)) ' +
      '{ a { position: -webkit-sticky; position: sticky } }'
  )
  equal(
    await run(
      '@MEDIA (min-resolution: 2dppx) { a { color: red } }',
      'safari 8'
    ),
    '@MEDIA (-webkit-min-device-pixel-ratio: 2), ' +
      '(min-resolution: 2dppx) { a { color: red } }'
  )
  equal(
    await run(
      '@-WEBKIT-KEYFRAMES spin { to { opacity: 1 } }' +
        '@KEYFRAMES spin { to { opacity: 1 } }',
      'chrome 60'
    ),
    '@KEYFRAMES spin { to { opacity: 1 } }'
  )
})

test.run()
