let parser = require('postcss-value-parser')

let Value = require('../value')

class ImageSet extends Value {
  /**
   * Use non-standard name for WebKit and Firefox
   */
  replace(string, prefix) {
    let parsed = parser(string)
    parsed.walk(node => {
      if (node.type === 'function' && node.value.toLowerCase() === this.name) {
        node.value = prefix + node.value
        if (prefix === '-webkit-') {
          // Only direct string arguments are URLs. Leave strings in type() and url() alone.
          for (let [i, arg] of node.nodes.entries()) {
            if (arg.type === 'string') {
              node.nodes[i] = { nodes: [arg], type: 'function', value: 'url' }
            }
          }
        }
      }
    })
    return parsed.toString()
  }
}

ImageSet.names = ['image-set']

module.exports = ImageSet
