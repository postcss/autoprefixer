let parser = require('postcss-value-parser')

let OldValue = require('../old-value')
let utils = require('../utils')
let Value = require('../value')

const IS_DIRECTION = /top|left|right|bottom/gi
const IS_ANGLE = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?(deg|grad|rad|turn)$/i

/**
 * Lowercase case-insensitive CSS keywords and angle units
 * in the first gradient argument
 */
function lowerKeywords(nodes) {
  for (let i = 0; i < nodes.length; i++) {
    let node = nodes[i]
    if (node.type === 'div') break
    if (node.type !== 'word') continue
    if (
      /^(to|at)$/i.test(node.value) ||
      (i === 0 && IS_ANGLE.test(node.value))
    ) {
      node.value = node.value.toLowerCase()
    }
  }
  return nodes
}

class Gradient extends Value {
  /**
   * Do not add non-webkit prefixes for list-style and object
   */
  add(decl, prefix, prefixes, result) {
    let p = decl.prop
    if (p.includes('mask')) {
      if (prefix === '-webkit-' || prefix === '-webkit- old') {
        return super.add(decl, prefix, prefixes, result)
      }
    } else if (
      p === 'list-style' ||
      p === 'list-style-image' ||
      p === 'content'
    ) {
      if (prefix === '-webkit-' || prefix === '-webkit- old') {
        return super.add(decl, prefix, prefixes, result)
      }
    } else {
      return super.add(decl, prefix, prefixes, result)
    }
    return undefined
  }

  /**
   * Get div token from exists parameters
   */
  cloneDiv(params) {
    for (let i of params) {
      if (i.type === 'div' && i.value === ',') {
        return i
      }
    }
    return { after: ' ', type: 'div', value: ',' }
  }

  /**
   * Get positions of color stops. Old WebKit requires a position in every
   * `color-stop()`, so stops without it are spread evenly between neighbors.
   */
  stopPositions(params) {
    let last = params.length - 1
    let positions = params.map((param, index) => {
      let tokens = param.filter(i => i.type === 'word' || i.type === 'function')
      return index > 0 && tokens[1] ? parser.stringify(tokens[1]) : undefined
    })
    for (let i = 2; i < last; i++) {
      if (positions[i]) continue
      let next = i + 1
      while (next < last && !positions[next]) next++
      let start = this.percent(positions[i - 1] || '0%')
      let end = Math.max(start, this.percent(positions[next] || '100%'))
      let step = (end - start) / (next - i + 1)
      if (isNaN(step)) return false
      for (let j = 1; i < next; i++, j++) {
        positions[i] = `${Math.round((start + step * j) * 1000) / 1000}%`
      }
    }
    return positions
  }

  /**
   * Convert position to a number of percents
   */
  percent(position) {
    let { number, unit } = parser.unit(position) || {}
    return unit === '%' || Number(number) === 0 ? Number(number) : NaN
  }

  /**
   * Change colors syntax to old webkit
   */
  colorStops(params) {
    let positions = this.stopPositions(params)
    if (!positions) return false

    let result = []
    for (let i = 0; i < params.length; i++) {
      let pos = positions[i]
      let param = params[i]
      let item
      if (i === 0) {
        continue
      }

      if (param.length === 0) {
        continue
      }

      let color = parser.stringify(param[0])

      let stop
      if (i === 1 && (!pos || pos === '0%')) {
        stop = `from(${color})`
      } else if (i === params.length - 1 && (!pos || pos === '100%')) {
        stop = `to(${color})`
      } else {
        stop = `color-stop(${pos}, ${color})`
      }

      let div = param[param.length - 1]
      params[i] = [{ type: 'word', value: stop }]
      if (div && div.type === 'div' && div.value === ',') {
        item = params[i].push(div)
      }
      result.push(item)
    }
    return result
  }

  /**
   * Change new direction to old
   */
  convertDirection(params) {
    if (params.length > 0) {
      if (params[0].value === 'to') {
        this.fixDirection(params)
      } else if (params[0].value.includes('deg')) {
        this.fixAngle(params)
      } else if (
        params[0].value === 'at' &&
        params[0].type === 'word' &&
        params.length > 2 &&
        params[1].type === 'space' &&
        this.name.endsWith('radial-gradient')
      ) {
        // Without a shape or size, the position is already first.
        params.splice(0, 2)
      } else if (this.isRadial(params)) {
        this.fixRadial(params)
      }
    }
    return params
  }

  /**
   * Add 90 degrees
   */
  fixAngle(params) {
    let first = params[0].value
    first = parseFloat(first)
    first = Math.abs(450 - first) % 360
    first = this.roundFloat(first, 3)
    params[0].value = `${first}deg`
  }

  /**
   * Replace `to top left` to `bottom right`
   */
  fixDirection(params) {
    params.splice(0, 2)

    for (let param of params) {
      if (param.type === 'div') {
        break
      }
      if (param.type === 'word') {
        param.value = this.revertDirection(param.value)
      }
    }
  }

  /**
   * Fix radial direction syntax
   */
  fixRadial(params) {
    let first = []
    let second = []
    let a, b, c, i, next

    for (i = 0; i < params.length - 2; i++) {
      a = params[i]
      b = params[i + 1]
      c = params[i + 2]
      if (a.type === 'space' && b.value === 'at' && c.type === 'space') {
        next = i + 3
        break
      } else {
        first.push(a)
      }
    }

    let div
    for (i = next; i < params.length; i++) {
      if (params[i].type === 'div') {
        div = params[i]
        break
      } else {
        second.push(params[i])
      }
    }

    params.splice(0, i, ...second, div, ...first)
  }

  /**
   * Split gradient arguments without splitting nested functions
   */
  getParams(nodes) {
    let params = [[]]
    for (let node of nodes) {
      params[params.length - 1].push(node)
      if (node.type === 'div' && node.value === ',') {
        params.push([])
      }
    }
    return params
  }

  /**
   * Is node a length, a percentage or a math function
   */
  isPosition(node) {
    if (node.type === 'function') {
      return /^((-webkit-|-moz-)?calc|min|max|clamp)$/i.test(node.value)
    }
    return node.type === 'word' && !!parser.unit(node.value)
  }

  /**
   * Find standalone color hints after the first argument
   */
  hasColorHint(params) {
    return params.slice(1).some(param => {
      let tokens = param.filter(i => i.type === 'word' || i.type === 'function')
      return tokens.length === 1 && this.isPosition(tokens[0])
    })
  }

  /**
   * Replace `red 10% 30%` to `red 10%, red 30%`, because browsers with prefixes
   * do not support color stops with two positions
   */
  splitPositions(nodes) {
    let div = this.cloneDiv(nodes)
    let result = []
    for (let param of this.getParams(nodes)) {
      let tokens = param.filter(i => i.type === 'word' || i.type === 'function')
      let [color, first, second] = tokens
      if (
        tokens.length !== 3 ||
        this.isPosition(color) ||
        !this.isPosition(first) ||
        !this.isPosition(second) ||
        /^(at|circle|ellipse)$/i.test(color.value)
      ) {
        result.push(...param)
      } else {
        result.push(
          ...param.slice(0, param.indexOf(first) + 1),
          div,
          color,
          { type: 'space', value: ' ' },
          ...param.slice(param.indexOf(second))
        )
      }
    }
    return result
  }

  /**
   * Warn once per browser and declaration about skipped gradients
   */
  warnColorHint(decl, result, browser = 'old WebKit') {
    if (!decl || !result) return
    let text = `Gradient color hints are not supported by ${browser}`
    let warned = result.messages.some(
      i => i.type === 'warning' && i.node === decl && i.text === text
    )
    if (!warned) utils.warn(result, text, { node: decl })
  }

  /**
   * Look for at word
   */
  isRadial(params) {
    let state = 'before'
    for (let param of params) {
      if (state === 'before' && param.type === 'space') {
        state = 'at'
      } else if (state === 'at' && param.value === 'at') {
        state = 'after'
      } else if (state === 'after' && param.type === 'space') {
        return true
      } else if (param.type === 'div') {
        break
      } else {
        state = 'before'
      }
    }
    return false
  }

  /**
   * Replace old direction to new
   */
  newDirection(params) {
    if (!params[0]) {
      return params
    }
    if (params[0].value === 'to') {
      return params
    }
    IS_DIRECTION.lastIndex = 0 // reset search index of global regexp
    if (!IS_DIRECTION.test(params[0].value)) {
      return params
    }

    params.unshift(
      {
        type: 'word',
        value: 'to'
      },
      {
        type: 'space',
        value: ' '
      }
    )

    for (let i = 2; i < params.length; i++) {
      if (params[i].type === 'div') {
        break
      }
      if (params[i].type === 'word') {
        params[i].value = this.revertDirection(params[i].value)
      }
    }

    return params
  }

  /**
   * Normalize angle
   */
  normalize(nodes, gradientName) {
    if (!nodes[0]) return nodes

    if (/-?\d+(.\d+)?grad/.test(nodes[0].value)) {
      nodes[0].value = this.normalizeUnit(nodes[0].value, 400)
    } else if (/-?\d+(.\d+)?rad/.test(nodes[0].value)) {
      nodes[0].value = this.normalizeUnit(nodes[0].value, 2 * Math.PI)
    } else if (/-?\d+(.\d+)?turn/.test(nodes[0].value)) {
      nodes[0].value = this.normalizeUnit(nodes[0].value, 1)
    } else if (nodes[0].value.includes('deg')) {
      let num = parseFloat(nodes[0].value)
      num = ((num % 360) + 360) % 360
      nodes[0].value = `${num}deg`
    }

    if (
      gradientName === 'linear-gradient' ||
      gradientName === 'repeating-linear-gradient'
    ) {
      let direction = nodes[0].value

      // Unitless zero for `<angle>` values are allowed in CSS gradients and transforms.
      // Spec: https://github.com/w3c/csswg-drafts/commit/602789171429b2231223ab1e5acf8f7f11652eb3
      if (direction === '0deg' || direction === '0') {
        nodes = this.replaceFirst(nodes, 'to', ' ', 'top')
      } else if (direction === '90deg') {
        nodes = this.replaceFirst(nodes, 'to', ' ', 'right')
      } else if (direction === '180deg') {
        nodes = this.replaceFirst(nodes, 'to', ' ', 'bottom') // default value
      } else if (direction === '270deg') {
        nodes = this.replaceFirst(nodes, 'to', ' ', 'left')
      }
    }

    return nodes
  }

  /**
   * Convert angle unit to deg
   */
  normalizeUnit(str, full) {
    let num = parseFloat(str)
    let deg = (num / full) * 360
    deg = ((deg % 360) + 360) % 360
    return `${deg}deg`
  }

  /**
   * Remove old WebKit gradient too
   */
  old(prefix) {
    if (prefix === '-webkit-') {
      let type
      if (this.name === 'linear-gradient') {
        type = 'linear'
      } else if (this.name === 'repeating-linear-gradient') {
        type = 'repeating-linear'
      } else if (this.name === 'repeating-radial-gradient') {
        type = 'repeating-radial'
      } else {
        type = 'radial'
      }
      let string = '-gradient'
      let regexp = utils.regexp(
        `-webkit-(${type}-gradient|gradient\\(\\s*${type})`,
        false
      )

      return new OldValue(this.name, prefix + this.name, string, regexp)
    } else {
      return super.old(prefix)
    }
  }

  /**
   * Change direction syntax to old webkit
   */
  oldDirection(params) {
    let div = this.cloneDiv(params[0])

    if (!params[0][0] || params[0][0].value !== 'to') {
      return params.unshift([
        { type: 'word', value: Gradient.oldDirections.bottom },
        div
      ])
    } else {
      let words = []
      for (let node of params[0].slice(2)) {
        if (node.type === 'word') {
          words.push(node.value.toLowerCase())
        }
      }

      words = words.join(' ')
      let old = Gradient.oldDirections[words] || words

      params[0] = [{ type: 'word', value: old }, div]
      return params[0]
    }
  }

  /**
   * Convert to old webkit syntax
   */
  oldWebkit(node, decl, result) {
    let { nodes } = node
    let string = parser.stringify(node.nodes)

    if (this.name !== 'linear-gradient') {
      return false
    }
    if (nodes.length === 0) {
      return false
    }
    if (nodes[0] && nodes[0].value.includes('deg')) {
      return false
    }
    if (
      string.includes('px') ||
      string.includes('-corner') ||
      string.includes('-side')
    ) {
      return false
    }
    if (string.includes('var(')) {
      return false
    }

    let params = this.getParams(nodes)
    this.oldDirection(params)
    if (this.hasColorHint(params)) {
      this.warnColorHint(decl, result)
      return false
    }
    if (!this.colorStops(params)) {
      return false
    }

    node.nodes = []
    for (let param of params) {
      node.nodes.push(...param)
    }

    node.nodes.unshift(
      { type: 'word', value: 'linear' },
      this.cloneDiv(node.nodes)
    )
    node.value = '-webkit-gradient'

    return true
  }

  /**
   * Change degrees for webkit prefix
   */
  replace(string, prefix, decl, result) {
    let ast = parser(string)
    for (let node of ast.nodes) {
      if (node.type !== 'function') continue
      let gradientName = node.value.toLowerCase()
      // Different gradient types are prefixed separately. Check every layer
      // so a hint in one cannot leave a partially prefixed Opera value.
      if (
        prefix === '-o-' &&
        Gradient.names.includes(gradientName) &&
        this.hasColorHint(this.getParams(node.nodes))
      ) {
        this.warnColorHint(decl, result, 'old Opera')
        return false
      }
      if (gradientName === this.name) {
        node.value = gradientName
        node.nodes = lowerKeywords(node.nodes)
        node.nodes = this.newDirection(node.nodes)
        node.nodes = this.normalize(node.nodes, gradientName)
        node.nodes = this.splitPositions(node.nodes)
        if (prefix === '-webkit- old') {
          let changes = this.oldWebkit(node, decl, result)
          if (!changes) {
            return false
          }
        } else {
          if (
            prefix === '-webkit-' &&
            this.hasColorHint(this.getParams(node.nodes))
          ) {
            this.warnColorHint(decl, result)
            return false
          }
          node.nodes = this.convertDirection(node.nodes)
          node.value = prefix + node.value
        }
      }
    }
    return ast.toString()
  }

  /**
   * Replace first token
   */
  replaceFirst(params, ...words) {
    let prefix = words.map(i => {
      if (i === ' ') {
        return { type: 'space', value: i }
      }
      return { type: 'word', value: i }
    })
    return prefix.concat(params.slice(1))
  }

  revertDirection(word) {
    return Gradient.directions[word.toLowerCase()] || word
  }

  /**
   * Round float and save digits under dot
   */
  roundFloat(float, digits) {
    return parseFloat(float.toFixed(digits))
  }
}

Gradient.names = [
  'linear-gradient',
  'repeating-linear-gradient',
  'radial-gradient',
  'repeating-radial-gradient'
]

Gradient.directions = {
  bottom: 'top',
  left: 'right',
  right: 'left',
  top: 'bottom' // default value
}

// Direction to replace
Gradient.oldDirections = {
  'bottom': 'left top, left bottom',
  'bottom left': 'right top, left bottom',
  'bottom right': 'left top, right bottom',
  'left': 'right top, left top',

  'left bottom': 'right top, left bottom',
  'left top': 'right bottom, left top',
  'right': 'left top, right top',
  'right bottom': 'left top, right bottom',
  'right top': 'left bottom, right top',
  'top': 'left bottom, left top',
  'top left': 'right bottom, left top',
  'top right': 'left bottom, right top'
}

module.exports = Gradient
