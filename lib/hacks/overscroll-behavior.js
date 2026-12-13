let Declaration = require('../declaration')
let { warn } = require('../utils')

const KNOWN = ['auto', 'chain', 'contain', 'none']
const CHAINING = ['auto', 'chain']

function valuesOf(decl) {
  return decl.value
    .toLowerCase()
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .split(/\s+/)
    .filter(value => value)
}

class OverscrollBehavior extends Declaration {
  /**
   * -ms-scroll-chaining has a single keyword for both axes, so a value
   * where one axis chains and the other does not can not be copied.
   * Warn and do nothing instead of silently changing the behaviour.
   */
  add(decl, prefix, prefixes, result) {
    let values = valuesOf(decl)
    if (
      values.length === 2 &&
      values.every(value => KNOWN.includes(value)) &&
      CHAINING.includes(values[0]) !== CHAINING.includes(values[1])
    ) {
      warn(
        result,
        '-ms-scroll-chaining does not support different ' +
          'overscroll-behavior values for each axis',
        { node: decl }
      )
      return undefined
    }
    return super.add(decl, prefix, prefixes, result)
  }

  /**
   * Return property name by spec
   */
  normalize() {
    return 'overscroll-behavior'
  }

  /**
   * Change property name for IE
   */
  prefixed(prop, prefix) {
    return prefix + 'scroll-chaining'
  }

  /**
   * Change value for IE
   */
  set(decl, prefix) {
    let values = valuesOf(decl)
    if (
      values.length > 0 &&
      values.length <= 2 &&
      values.every(value => KNOWN.includes(value))
    ) {
      decl.value = values.some(value => value === 'contain' || value === 'none')
        ? 'none'
        : 'chained'
    }
    return super.set(decl, prefix)
  }
}

OverscrollBehavior.names = ['overscroll-behavior', 'scroll-chaining']

module.exports = OverscrollBehavior
