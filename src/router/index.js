import { route } from 'quasar/wrappers'
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from 'vue-router'
import routes from './routes'
import { useAuthStore } from 'src/stores/auth.store'
import emitter from 'src/boot/emitter'
import { nextTick, provide } from 'vue'
import { useUserStore } from 'stores/usuarios/user.store'

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
    ? createWebHistory
    : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  Router.beforeEach(async (to, from) => {
    console.log(to)
    emitter.emit('loader', 'stop')

    const authStore = useAuthStore()

    const isPublic = to.meta?.public
    const haveToken = () => authStore.user.access

    const isLogin = to.name === 'login'
    const goToLogin = { name: 'login', query: { redirect: to.fullPath } }
    	console.log({to, from})
    // ta indo pra login passou logout na query
    if (isLogin && to.query.logout) return true
    // se ta no login e tem usuario
    else if (isLogin && haveToken()) return { name: 'admin' }
    // se é publica
    else if (isPublic) return true
    // se tem usuario
    else if (haveToken()) return true
    // se nao tem usuario e nao ta no login
    else if (!haveToken() && !isLogin) return goToLogin
    // no fim das contas volta pro login
    else return goToLogin
  })

  // Router.beforeEach(async (to, from, next) => {
  //   // console.log(to)
  //   emitter.emit('loader', 'stop')
  //   // redirect to login page if not logged in and trying to access a restricted page
  //   const auth = useAuthStore()
  //   const publicPage = to.meta?.public // ['/login', '/cliente']

  //   const haveRefresh = auth.user.refresh
  //   const haveToken = auth.user.access

  //   if (publicPage && !haveRefresh && !haveToken) {
  //     next({ path: '/login' })
  //   } else if (to.fullPath === '/login' && haveRefresh) {
  //     next({ path: '/' })
  //   } else if (
  //     to.path === '/cliente/cardapio' ||
  //     to.path === '/cliente/pedidos'
  //   ) {
  //     const hasLength = Object.keys(to.query).length > 0
  //     if (hasLength && to.query.cardapio && to.query.restaurante) {
  //       next()
  //     } else {
  //       next({ path: '/login' })
  //     }
  //   } else {
  //     next()
  //   }
  // })

  return Router
})
