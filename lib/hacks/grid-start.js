let Declaration = require('../declaration')
let utils = require('./grid-utils')

class GridStart extends Declaration {
  /**
   * Do not add prefix for unsupported value in IE
   */
  check(decl) {
    let value = decl.value.toLowerCase()
    return !value.includes('/') && !value.includes('span')
  }

  /**
   * Return a final spec property
   */
  normalize(prop) {
    return prop.replace('-start', '')
  }

  /**
   * Scale line number for IE grids with gaps
   */
  insert(decl, prefix, prefixes, result) {
    if (prefix !== '-ms-') return super.insert(decl, prefix, prefixes)

    let axis = decl.prop.includes('row') ? 'row' : 'column'
    let gap = utils.getGridGapForPlacement(
      decl,
      this.all.processor.gridStatus(decl.parent, result)
    )[axis]
    if (!gap) return super.insert(decl, prefix, prefixes)

    let value = decl.value
    decl.value = String(utils.scaleTrack(value.trim(), gap))
    let inserted = super.insert(decl, prefix, prefixes)
    decl.value = value
    return inserted
  }

  /**
   * Change property name for IE
   */
  prefixed(prop, prefix) {
    let result = super.prefixed(prop, prefix)
    if (prefix === '-ms-') {
      result = result.replace('-start', '')
    }
    return result
  }
}

GridStart.names = ['grid-row-start', 'grid-column-start']

module.exports = GridStart
