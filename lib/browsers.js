let browserslist = require('browserslist')
let { agents } = require('caniuse-lite/dist/unpacker/agents')
let parser = require('postcss-value-parser')

let utils = require('./utils')
let vendor = require('./vendor')

class Browsers {
  constructor(data, requirements, options, browserslistOpts) {
    this.data = data
    this.options = options || {}
    this.browserslistOpts = browserslistOpts || {}
    this.selected = this.parse(requirements)
  }

  /**
   * Return all prefixes for default browser data
   */
  static prefixes() {
    if (this.prefixesCache) {
      return this.prefixesCache
    }

    this.prefixesCache = []
    for (let name in agents) {
      this.prefixesCache.push(`-${agents[name].prefix}-`)
    }

    this.prefixesCache = utils
      .uniq(this.prefixesCache)
      .sort((a, b) => b.length - a.length)

    return this.prefixesCache
  }

  /**
   * Return all possible prefixes used in value. Text inside `url()`, strings
   * and custom names, like `url(logo-ms-teams.svg)`, is not a prefix.
   */
  static valuePrefixes(value) {
    if (!this.prefixesRegexp) {
      this.prefixesRegexp = new RegExp(this.prefixes().join('|'))
    }

    let found = []
    if (!this.prefixesRegexp.test(value)) return found

    parser(value).walk(node => {
      if (node.type === 'function' && node.value.toLowerCase() === 'url') {
        return false
      }
      if (node.type === 'function' || node.type === 'word') {
        let prefix = vendor.prefix(node.value)
        if (this.prefixes().includes(prefix)) found.push(prefix)
      }
      return undefined
    })
    return found
  }

  /**
   * Check is value contain any possible prefix
   */
  static withPrefix(value) {
    return this.valuePrefixes(value).length > 0
  }

  /**
   * Is browser is selected by requirements
   */
  isSelected(browser) {
    return this.selected.includes(browser)
  }

  /**
   * Return browsers selected by requirements
   */
  parse(requirements) {
    let opts = {}
    for (let i in this.browserslistOpts) {
      opts[i] = this.browserslistOpts[i]
    }
    opts.path = this.options.from
    let { browsers, configFile } = browserslist.resolve(requirements, opts)
    this.configFile = configFile
    return browsers
  }

  /**
   * Return prefix for selected browser
   */
  prefix(browser) {
    let [name, version] = browser.split(' ')
    let data = this.data[name]

    let prefix = data.prefix_exceptions && data.prefix_exceptions[version]
    if (!prefix) {
      prefix = data.prefix
    }
    return `-${prefix}-`
  }
}

module.exports = Browsers
