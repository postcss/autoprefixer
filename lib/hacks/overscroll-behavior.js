let Declaration = require('../declaration')

class OverscrollBehavior extends Declaration {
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
    let values = decl.value
      .toLowerCase()
      .replace(/\/\*[\s\S]*?\*\//g, ' ')
      .split(/\s+/)
      .filter(value => value)
    let known = ['auto', 'chain', 'contain', 'none']
    if (
      values.length > 0 &&
      values.length <= 2 &&
      values.every(value => known.includes(value))
    ) {
      // -ms-scroll-chaining takes a single keyword for both axes, so
      // a contain or none on either axis turns chaining off
      decl.value = values.some(value => value === 'contain' || value === 'none')
        ? 'none'
        : 'chained'
    }
    return super.set(decl, prefix)
  }
}

OverscrollBehavior.names = ['overscroll-behavior', 'scroll-chaining']

module.exports = OverscrollBehavior
