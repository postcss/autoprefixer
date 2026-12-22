let Declaration = require('../declaration')
let { isPureNumber, warn } = require('../utils')
let utils = require('./grid-utils')

class GridEnd extends Declaration {
  /**
   * Change repeating syntax for IE
   */
  insert(decl, prefix, prefixes, result) {
    if (prefix !== '-ms-') return super.insert(decl, prefix, prefixes)

    let clonedDecl = this.clone(decl)

    let startProp = decl.prop.replace(/end$/, 'start')
    let spanProp = prefix + decl.prop.replace(/end$/, 'span')

    if (decl.parent.some(i => i.prop === spanProp)) {
      return undefined
    }

    clonedDecl.prop = spanProp

    let axis = decl.prop.includes('row') ? 'row' : 'column'
    let gap = utils.getGridGapForPlacement(
      decl,
      this.all.processor.gridStatus(decl.parent, result)
    )[axis]

    if (decl.value.toLowerCase().includes('span')) {
      let value = decl.value.replace(/span\s/i, '').trim()
      clonedDecl.value = String(utils.scaleTrack(value, gap))
    } else {
      let startDecl
      decl.parent.walkDecls(startProp, d => {
        startDecl = d
      })
      if (startDecl) {
        if (isPureNumber(startDecl.value)) {
          let value = Number(decl.value) - Number(startDecl.value) + ''
          clonedDecl.value = String(utils.scaleTrack(value, gap))
        } else {
          return undefined
        }
      } else {
        warn(
          result,
          `Can not prefix ${decl.prop} (${startProp} is not found)`,
          { node: decl }
        )
        return undefined
      }
    }

    decl.cloneBefore(clonedDecl)

    return undefined
  }
}

GridEnd.names = ['grid-row-end', 'grid-column-end']

module.exports = GridEnd
