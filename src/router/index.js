import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'
import { nextTick } from 'vue'
import { route } from 'quasar/wrappers'
import { useUserStore } from 'stores/usuarios/user.store'
import routes from './routes'

import emitter from 'src/boot/emitter'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useAuthStore } from 'src/stores/auth.store'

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

export default route(function (/* { store, ssrContext } */) {
  Router.beforeEach(async (to, from) => {
    emitter.emit('loader', 'stop')
    const usuarioStore = useUsuarioStore()
    const authStore = useAuthStore()

    await usuarioStore.getUsuarioLogado()
    const isPublic = to.meta?.public

    const isAdmin = to.meta?.isAdmin

    const haveToken = () => authStore.user?.access
    const haveAdmin = usuarioStore.usuarioLogado?.usuario?.is_staff

    const isLogin = to.name === 'login'

    const goToLogin = { name: 'login', query: { redirect: to.fullPath } }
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

  return Router
})
export { Router }
