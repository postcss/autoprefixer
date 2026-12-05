let Declaration = require('../declaration')
let utils = require('../utils')

class LineClamp extends Declaration {
  constructor(name, prefixes, all) {
    super(name, prefixes, all)

    if (this.prefixes) {
      this.prefixes = utils.uniq(this.prefixes.map(() => '-webkit-'))
    }
  }

  /**
   * Check for values supported by `-webkit-line-clamp`
   */
  check(decl) {
    let value = decl.value.trim()
    return /^(?:none|0*[1-9]\d*)$/i.test(value)
  }
}

LineClamp.names = ['line-clamp']

module.exports = LineClamp
