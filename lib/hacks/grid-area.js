let Declaration = require('../declaration')
let utils = require('./grid-utils')

class GridArea extends Declaration {
  /**
   * Translate grid-area to separate -ms- prefixed properties
   */
  insert(decl, prefix, prefixes, result) {
    if (prefix !== '-ms-') return super.insert(decl, prefix, prefixes)

    let values = utils.parse(decl)

    let gaps = utils.getGridGapForPlacement(
      decl,
      this.all.processor.gridStatus(decl.parent, result)
    )
    let translateRow = utils.translate(values, 0, 2)
    let translateColumn = utils.translate(values, 1, 3)
    let row = utils.scalePlacement(translateRow[0], translateRow[1], gaps.row)
    let column = utils.scalePlacement(
      translateColumn[0],
      translateColumn[1],
      gaps.column
    )
    let rowStart = row[0]
    let rowSpan = row[1]
    let columnStart = column[0]
    let columnSpan = column[1]

    ;[
      ['grid-row', rowStart],
      ['grid-row-span', rowSpan],
      ['grid-column', columnStart],
      ['grid-column-span', columnSpan]
    ].forEach(([prop, value]) => {
      utils.insertDecl(decl, prop, value)
    })

    utils.warnTemplateSelectorNotFound(decl, result)
    utils.warnIfGridRowColumnExists(decl, result)

    return undefined
  }
}

GridArea.names = ['grid-area']

module.exports = GridArea
