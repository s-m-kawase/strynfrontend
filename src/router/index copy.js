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
import { useUsuarioStore} from 'stores/usuarios/usuarios.store'
import { storeToRefs } from 'pinia'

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

    emitter.emit('loader', 'stop')
    const usuarioStore = useUsuarioStore()
    const authStore = useAuthStore()
    
    await usuarioStore.getUsuarioLogado()
    const isPublic = to.meta?.public

    const isAdmin = to.meta?.isAdmin
    
    const haveToken = () => authStore.user.access
    const haveAdmin =  usuarioStore.usuarioLogado.usuario?.is_staff
  


    const isLogin = to.name === 'login'

    const goToLogin = { name: 'login', query: { redirect: to.fullPath } }
    // ta indo pra login passou logout na query
    if (isLogin && to.query.logout) return true
    // se ta no login e tem usuario
    else if (isLogin && haveToken()) return { name: 'admin' }
    // se é publica
    else if (isPublic) return true
    // se é admin
    else if (isAdmin && haveToken()) {
   
      // If the route is an admin-only route and the user is not an admin,
      // redirect them to a different route, such as the login page.

      if (!haveAdmin && !isPublic) return { name: '404' }
      else return true
    }
    // se tem usuario
    else if (haveToken()) return true
    // se nao tem usuario e nao ta no login
    else if (!haveToken() && !isLogin) return goToLogin
    // no fim das contas volta pro login
    else return goToLogin
  })
})

export { Router }
