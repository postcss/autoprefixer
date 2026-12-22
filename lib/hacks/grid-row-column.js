let Declaration = require('../declaration')
let utils = require('./grid-utils')

class GridRowColumn extends Declaration {
  /**
   * Translate grid-row / grid-column to separate -ms- prefixed properties
   */
  insert(decl, prefix, prefixes, result) {
    if (prefix !== '-ms-') return super.insert(decl, prefix, prefixes)

    let values = utils.parse(decl)
    let [start, span] = utils.translate(values, 0, 1)

    let hasStartValueSpan =
      values[0] && values[0].some(value => value.toLowerCase() === 'span')

    if (hasStartValueSpan) {
      span = values[0].join('').replace(/\D/g, '')
    }

    let axis = decl.prop.includes('row') ? 'row' : 'column'
    let gap = utils.getGridGapForPlacement(
      decl,
      this.all.processor.gridStatus(decl.parent, result)
    )[axis]
    let placement = utils.scalePlacement(start, span, gap)

    ;[
      [decl.prop, placement[0]],
      [`${decl.prop}-span`, placement[1]]
    ].forEach(([prop, value]) => {
      utils.insertDecl(decl, prop, value)
    })

    return undefined
  }
}

GridRowColumn.names = ['grid-row', 'grid-column']

module.exports = GridRowColumn
