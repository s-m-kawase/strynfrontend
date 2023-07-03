import { route } from 'quasar/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'
import { useAuthStore } from 'src/stores/auth.store'
import emitter from 'src/boot/emitter'
import { nextTick } from 'vue'

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default route(function (/* { store, ssrContext } */) {

  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath

    history: createHistory(process.env.VUE_ROUTER_BASE),

  })

  Router.beforeEach(async (to, from, next) => {
    // console.log(to)
    emitter.emit('loader', 'stop')
    // redirect to login page if not logged in and trying to access a restricted page
    const auth = useAuthStore()
    const publicPages = ['/login', '/cliente/', '/cliente/pedidos/']
    const paginasObrigatorias = !publicPages.includes(to.path)
    const haveRefresh = auth.user.refresh
    const haveToken = auth.user.access

    const dadosRestaurante = JSON.parse(
      localStorage.getItem('dados_restaurante')
    )

    console.log(to.fullPath)

    if (paginasObrigatorias && !haveRefresh && !haveToken) {
      next({ path: '/login' })
    } else if (to.fullPath === '/login' && haveRefresh) {
      next({ path: '/' })
    } else if (
      (to.fullPath.includes('/cliente/cardapio') && !haveToken) ||
      (to.path === '/cliente/pedidos' && !haveToken)
    ) {
      const hasLength = Object.keys(to.query).length > 0
      if (hasLength && to.query.cardapio && to.query.restaurante) {
        next()
      } else {
        next({ path: '/login' })
      }
    } else {
      next()
    }
  })



  return Router
})

