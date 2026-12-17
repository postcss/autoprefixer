let list = require('postcss').list

let Value = require('../value')

const PERCENTAGE = /^\s*([+-]?(\d*\.)?\d+(e[+-]?\d+)?%?)/i
const AMOUNT = /^[+-]?(\d*\.)?\d+(e[+-]?\d+)?%?$/i

function takeAmount(image) {
  let words = list.space(image)
  let index = [0, words.length - 1].find(i => AMOUNT.test(words[i]))
  if (index === undefined || words.length < 2) return { image }
  let amount = words[index]
  words.splice(index, 1)
  return { amount, image: words.join(' ') }
}

function restAmount(amount) {
  let isPercentage = amount.endsWith('%')
  let rest = (isPercentage ? 100 : 1) - parseFloat(amount)
  return +Math.max(rest, 0).toFixed(10) + (isPercentage ? '%' : '')
}

class CrossFade extends Value {
  replace(string, prefix) {
    return list
      .space(string)
      .map(value => {
        if (value.slice(0, +this.name.length + 1) !== this.name + '(') {
          return value
        }

        let close = value.lastIndexOf(')')
        let after = value.slice(close + 1)
        let args = value.slice(this.name.length + 1, close)

        if (prefix === '-webkit-') {
          let amount = '0.5'
          let match = args.match(PERCENTAGE)
          if (match) {
            args = args.slice(match[0].length).trim()
            amount = restAmount(match[1])
          }
          let images = list.comma(args)
          if (images.length === 2) {
            let [from, to] = images.map(takeAmount)
            if (from.amount || to.amount) {
              args = `${from.image}, ${to.image}`
              if (!match) {
                amount = from.amount ? restAmount(from.amount) : to.amount
              }
            }
          }
          args += `, ${amount}`
        }
        return prefix + this.name + '(' + args + ')' + after
      })
      .join(' ')
  }
}

CrossFade.names = ['cross-fade']

module.exports = CrossFade
