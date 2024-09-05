import { LoadingBar } from 'quasar'

function logURLS(url) {
  const index = url.indexOf('/api/') + 5
  const method = window._url_method
  const key = `${method.toUpperCase()} ` + url.slice(index)

  const color = {
    patch: '_silver',
    get: '_green',
    post: '_yellow',
    delete: '_red',
  }

  const type = color[method] ? color[method] : '_logsimple'
  window[type](key) // window._green
}

LoadingBar.setDefaults({
  // return a Boolean which has the meaning of
  // "should this URL trigger LoadingBar?"
  size: '4px',
  color: 'primary',
  hijackFilter(url) {
    logURLS(url)
    const list = [/loading/].filter((i) => i.test(url))
    const verif = Boolean(list.length)
    const deveAcionar = verif
    return deveAcionar
  },
})
