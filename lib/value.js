let parser = require('postcss-value-parser')

let OldValue = require('./old-value')
let Prefixer = require('./prefixer')
let utils = require('./utils')
let vendor = require('./vendor')

function valueTokens(nodes) {
  let tokens = []
  for (let node of nodes) {
    if (node.type === 'comment' || node.type === 'space') {
      continue
    } else if (node.type === 'function') {
      tokens.push(['function', node.value, valueTokens(node.nodes)])
    } else if (node.type === 'string') {
      tokens.push(['string', node.quote, node.value])
    } else {
      tokens.push([node.type, node.value])
    }
  }
  return tokens
}

function normalizeValue(value) {
  return JSON.stringify(valueTokens(parser(value).nodes))
}

/**
 * Is there a function with the prefix inside a function with another prefix,
 * like `-o-linear-gradient(-webkit-calc(…), …)`
 */
function hasMixedPrefixes(nodes, parentPrefix) {
  return nodes.some(node => {
    if (node.type !== 'function') return false
    let prefix = vendor.prefix(node.value)
    if (prefix && parentPrefix && prefix !== parentPrefix) return true
    return hasMixedPrefixes(node.nodes, prefix || parentPrefix)
  })
}

class Value extends Prefixer {
  /**
   * Clone decl for each prefixed values
   */
  static save(prefixes, decl) {
    let prop = decl.prop
    let result = []

    for (let prefix in decl._autoprefixerValues) {
      let value = decl._autoprefixerValues[prefix]

      if (value === decl.value) {
        continue
      }

      let item
      let propPrefix = vendor.prefix(prop)

      if (propPrefix === '-pie-') {
        continue
      }

      if (propPrefix === prefix) {
        item = decl.value = value
        result.push(item)
        continue
      }

      let prefixed = prefixes.prefixed(prop, prefix)
      let rule = decl.parent

      if (!rule.every(i => i.prop !== prefixed)) {
        result.push(item)
        continue
      }

      let trimmed = normalizeValue(value)
      let already = rule.some(
        i => i.prop === decl.prop && normalizeValue(i.value) === trimmed
      )

      if (already) {
        result.push(item)
        continue
      }

      let cloned = this.clone(decl, { value })
      item = decl.parent.insertBefore(decl, cloned)

      result.push(item)
    }

    return result
  }

  /**
   * Save values with next prefixed token
   */
  add(decl, prefix, prefixes, result) {
    if (!decl._autoprefixerValues) {
      decl._autoprefixerValues = {}
    }
    let value = decl._autoprefixerValues[prefix] || this.value(decl)

    let before
    do {
      before = value
      value = this.replace(value, prefix, decl, result)
      if (value === false) return
    } while (value !== before)

    // No browser supports a function with a prefix of another browser
    if (
      /-\w+-/.test(decl.value) &&
      hasMixedPrefixes(parser(value).nodes, '')
    ) {
      return
    }

    decl._autoprefixerValues[prefix] = value
  }

  /**
   * Is declaration need to be prefixed
   */
  check(decl) {
    let value = decl.value
    if (!this.nameRegexp) {
      this.nameRegexp = new RegExp(utils.escapeRegexp(this.name), 'i')
    }
    if (!this.nameRegexp.test(value)) {
      return false
    }

    return !!value.match(this.regexp())
  }

  /**
   * Return function to fast find prefixed value
   */
  old(prefix) {
    return new OldValue(this.name, prefix + this.name)
  }

  /**
   * Lazy regexp loading
   */
  regexp() {
    return this.regexpCache || (this.regexpCache = utils.regexp(this.name))
  }

  /**
   * Add prefix to values in string
   */
  replace(string, prefix) {
    return string.replace(this.regexp(), `$1${prefix}$2`)
  }

  /**
   * Get value with comments if it was not changed
   */
  value(decl) {
    if (decl.raws.value && decl.raws.value.value === decl.value) {
      return decl.raws.value.raw
    } else {
      return decl.value
    }
  }
}

module.exports = Value
