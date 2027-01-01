let FractionJs = require('fraction.js')
let parser = require('postcss-value-parser')

let Prefixer = require('./prefixer')
let utils = require('./utils')

const REGEXP =
  /(min|max)-resolution\s*:\s*(?:\d+(?:\.\d+)?|\.\d+)(dppx|dpcm|dpi|x)/gi
const SPLIT =
  /(min|max)-resolution(\s*:\s*)(\d+(?:\.\d+)?|\.\d+)(dppx|dpcm|dpi|x)/i

class Resolution extends Prefixer {
  /**
   * Remove prefixed queries
   */
  clean(rule) {
    if (!this.bad) {
      this.bad = []
      for (let prefix of this.prefixes) {
        this.bad.push(this.prefixName(prefix, 'min'))
        this.bad.push(this.prefixName(prefix, 'max'))
      }
    }

    rule.params = utils.editList(rule.params, queries => {
      return queries
        .filter(
          query =>
            query.includes('-resolution') ||
            this.bad.every(i => !query.includes(i))
        )
        .map(query => this.cleanConditions(query))
    })
  }

  /**
   * Remove redundant conditions, not the entire query. Only split top-level
   * conjunctions: a nested condition or an alternative can mean something else.
   */
  cleanConditions(query) {
    if (!this.bad.some(name => query.includes(name))) return query

    let parts = [[]]
    for (let node of parser(query).nodes) {
      if (node.type === 'word' && node.value.toLowerCase() === 'or') {
        return query
      }
      if (node.type === 'word' && node.value.toLowerCase() === 'and') {
        parts.push([])
      } else if (node.type !== 'space') {
        parts[parts.length - 1].push(node)
      }
    }
    if (parts.some(part => !part.length)) return query
    let features = parts.map(part => {
      let group = part[0]
      if (part.length !== 1 || group.type !== 'function' || group.value) {
        return undefined
      }
      if (group.nodes[1]?.value === ':') return group.nodes[0].value
      return undefined
    })
    let standard = new Set(features)
    let kept = parts.filter((part, index) => {
      let name = features[index]
      if (!this.bad.includes(name)) return true
      let bound = name.includes('min') ? 'min' : 'max'
      return !standard.has(bound + '-resolution')
    })
    if (kept.length === parts.length) return query
    return kept
      .map(part =>
        query.slice(part[0].sourceIndex, part[part.length - 1].sourceEndIndex)
      )
      .join(' and ')
  }

  /**
   * Return prefixed query name
   */
  prefixName(prefix, name) {
    if (prefix === '-moz-') {
      return name + '--moz-device-pixel-ratio'
    } else {
      return prefix + name + '-device-pixel-ratio'
    }
  }

  /**
   * Return prefixed query
   */
  prefixQuery(prefix, name, colon, value, units) {
    value = new FractionJs(value)

    // 1dpcm = 2.54dpi
    // 1dppx = 96dpi
    if (units === 'dpi') {
      value = value.div(96)
    } else if (units === 'dpcm') {
      value = value.mul(2.54).div(96)
    }
    value = value.simplify()

    if (prefix === '-o-') {
      value = value.n + '/' + value.d
    }
    return this.prefixName(prefix, name) + colon + value
  }

  /**
   * Add prefixed queries
   */
  process(rule) {
    let parent = this.parentPrefix(rule)
    let prefixes = parent ? [parent] : this.prefixes

    rule.params = utils.editList(rule.params, (origin, prefixed) => {
      for (let query of origin) {
        if (
          !query.includes('min-resolution') &&
          !query.includes('max-resolution')
        ) {
          prefixed.push(query)
          continue
        }

        for (let prefix of prefixes) {
          let processed = query.replace(REGEXP, str => {
            let parts = str.match(SPLIT)
            return this.prefixQuery(
              prefix,
              parts[1],
              parts[2],
              parts[3],
              parts[4]
            )
          })
          prefixed.push(processed)
        }
        prefixed.push(query)
      }

      return utils.uniq(prefixed)
    })
  }
}

module.exports = Resolution
