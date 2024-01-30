import DesignSystem from 'src/pages/DesignSystem/DesignSystem.vue'
import PageHome from 'src/pages/Home/PageHome.vue'
import PageCardapio from 'src/pages/Cardapio/PageCardapio.vue'
import PagePedidos from 'src/pages/Pedidos/PagePedidos.vue'
import PageFinanceiro from 'src/pages/Financeiro/PageFinanceiro.vue'
import PageLogin from 'src/pages/Login/PageLogin.vue'
import PageHomeCliente from 'src/pages/HomeCliente/PageHomeCliente.vue'
import LayoutAdministrativoVue from 'src/layouts/LayoutAdministrativo.vue'
import LayoutCliente from 'src/layouts/LayoutCliente.vue'
// import SelecionarFormaPagamento from 'src/pages/FormaPagamento/PageFormaPagamento.vue'
// import PageBusca from 'src/pages/Busca/PageBusca.vue'
import PagePedidosCliente from 'src/pages/PedidosCliente/PagePedidosCliente.vue'
import PagePerfilCliente from 'src/pages/PerfilCliente/PagePerfilCliente.vue'
import PageGestorPedidos from 'src/pages/GestorPedidos/PageGestorPedidos.vue'
import PageCozinha from 'src/pages/Cozinha/PageCozinha.vue'
import BlankPage from 'src/pages/BlankPage/BlankPage.vue'
import PageGeneratorQRCode from 'src/pages/GeneratorQRCode/PageGeneratorQRCode.vue'
// import ModalSacolaResumoItem from 'src/components/ModaisVisaoCliente/ModalSacolaResumoItem.vue'
// import PageClienteLogin from 'pages/ClienteLogin/PageClienteLogin.vue'
import PageCupom from 'pages/Cupom/PageCupom.vue'
import { decode } from 'utils/crypto'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { usePermissions } from 'stores/usuarios/permissoes.store'
// import { useUserStore } from 'stores/usuarios/user.store'
import {menuList} from 'utils/menuList'
// import router from '.'

// import { useMesaStore } from 'stores/useMesa.store'

// function needAllParams(arr) {
//   return function (to) {
//     const verif = arr.every((i) => !!to.params[i])
//     return verif ? true : { name: '404' }
//   }
// }

// async function ifSuperUser(route, from, next) {
//   const usuarioStore = useUsuarioStore()
//   const usuarioLogado = usuarioStore.usuarioLogado

//   if (!usuarioLogado?.usuario?.id) {
//     await usuarioStore.getUsuarioLogado()
//   }

//   const isSuperUser = usuarioLogado?.usuario.is_superuser

//   if (isSuperUser) {
//     next()
//     return
//   }

//   const userGroups = usuarioLogado?.usuario?.groups
//   const userGroupsNames = userGroups?.map((g) => g)
//   const routeName = route.name
//   const threeMainGroups = ['cozinha', 'gestor de pedidos', 'gestor restaurante']

//   console.log('Route:', routeName);

//   const hasMainGroup = threeMainGroups.some(group => userGroupsNames.includes(group));

//   if (hasMainGroup) {
//     console.log('Permission granted. Redirecting to:', routeName);
//     next()
//   } else {
//     console.log('Permission denied. Returning null.');
//     next({ name: '404' })
//   }
// }

// async function ifMainGroup(route, from, next) {
//   const usuarioStore = useUsuarioStore()
//   const usuarioLogado = usuarioStore.usuarioLogado

//   if (!usuarioLogado?.usuario?.id) {
//     await usuarioStore.getUsuarioLogado()
//   }

//   const userGroups = usuarioLogado?.usuario?.groups
//   const userGroupsNames = userGroups.map((g) => g.toLowerCase())
//   const routeName = route.name

//   const threeMainGroups = ['cozinha', 'gestor de pedidos', 'gestor restaurante']

//   console.log('Route:', routeName); // output: admin
//   console.log('User Groups:', userGroupsNames); // output: ['cozinha']

//   const hasMainGroup = threeMainGroups.some(group => userGroupsNames.includes(group));
  
//   console.log('Has main group:', hasMainGroup);

//   // if (hasMainGroup) {
//   //   console.log('Permission granted. Redirecting to:', routeName);
//   //   return routeName; // Return the route name for redirection
//   // }

//   console.log('Permission denied. Returning null.');
//   return null;
// }

// async function checkBeforeEnter(to, from, next) {
//   const res = await ifMainGroup(to, from)
//   console.log('gp', res);

//   if (res) {
//     next();
//   } else {
//     next({
//       name: res || '404',
//     });
//   }
// }

/**
 * Pega as permissoes no menulist
 * verifica se o usuario tem alguma dessas permissoes
 * caso o usuario seja permitido, libera a navegacao
 * @param {string} routeName
 * @returns {function}
 */

const userTypes = {
  'cozinha': 'cozinha',
  'gestor-pedidos':  'gestor-pedidos',
  'gestor_restaurante':  'admin',

}


function getPermissions(routeName) {
  // lista de permissoes e ver se rota atende a algum item da lista
  const list = menuList.value
  const routeActive = list.find((i) => i.name === routeName)
  const routePermissions = routeActive?.permission

  return async (to, from) => {
    const userStore = useUsuarioStore()
    const notHaveUser = () => !userStore.user?.id
    const userHavePermission = (name) => {
      return userStore.user.groups
        ?.map(({name}) => name.toLowerCase())
        .includes(name.toLowerCase())
    }

    if(to.name === 'login') return true

    if (notHaveUser()) await userStore.getUsuarioLogado()
    // if (notHaveUser()) return { name: 'login'}


    const superGroups = userStore.superGroups

    const isSuperGroups = superGroups.some((item) =>
      userStore.user.groups
        ?.map(({name}) => name.toLowerCase())
        .includes(item.toLowerCase())
    )

    const user = userStore.user
    const permissionType = user.groups?.at()?.name

    if (isSuperGroups || userStore.user.is_superuser ) return true
    else if (!routePermissions) return userTypes[permissionType] || {name:'404'}

    const validation = routePermissions.filter((name) => {
      const havePermission = userHavePermission(name)
      return havePermission
    })
  // debugger
    if (validation?.length) return true
    else return userTypes[permissionType] || {name:'404'}
  }
}


const routes = [
  {
    path: '/',
    component: LayoutAdministrativoVue,
    redirect: '/admin',
    children: [
      {
        name: 'admin',
        path: '/admin',
        component: PageHome,
        beforeEnter: [getPermissions('admin')],
        meta: {
          breadcrumbs: [{ label: 'Home', name: 'admin' }],
          isAdmin: true,
          permission: ['cozinha', 'gestor de pedidos', 'gestor restaurante'],
        },
      },
      {
        name: 'cardapio',
        path: '/cardapio',
        component: PageCardapio,
        beforeEnter: [getPermissions('cardapio')],
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cardápio', name: 'cardapio' },
          ],
          isAdmin: true,
          permission: ['cozinha', 'gestor de pedidos', 'gestor restaurante'], // cozinha?
        },
      },
      {
        name: 'pedidos',
        path: '/pedidos',
        component: PagePedidos,
        beforeEnter: [getPermissions('pedidos')],
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Pedidos', name: 'pedidos' },
          ],
          isAdmin: true,
          permission: ['gestor de pedidos', 'gestor restaurante'],
        },
      },
      {
        name: 'cupons',
        path: '/cupons',
        component: PageCupom,
        beforeEnter: [getPermissions('cupons')],

        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cupons', name: 'cupons' },
          ],
          isAdmin: true,
          permission: ['gestor de pedidos', 'gestor restaurante'],
        },
      },
      {
        name: 'financeiro',
        path: '/financeiro',
        component: PageFinanceiro,
        beforeEnter: [getPermissions('financeiro')],

        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Financeiro', name: 'financeiro' },
          ],
          isAdmin: true,
          permission: ['gestor de pedidos', 'gestor restaurante'],
        },
      },
      {
        name: 'gestor-pedidos',
        path: '/gestor-pedidos',
        component: PageGestorPedidos,
        beforeEnter: [getPermissions('gestor-pedidos')],

        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Gestor de Pedidos', name: 'gestor-pedidos' },
          ],
          isAdmin: true,
          permission: ['gestor de pedidos', 'gestor restaurante'],
        },
      },
      {
        name: 'cozinha',
        path: '/cozinha',
        component: PageCozinha,
        beforeEnter: [getPermissions('cozinha')],

        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cozinha', name: 'cozinha' },
          ],
          isAdmin: true,
          permission: ['cozinha', 'gestor restaurante'],
        },
      },
    ],
  },

  /**
   * Rotas da visão do cliente
   */
  {
    path: '/cliente/:cardapio/:restaurante',
    component: LayoutCliente,
    meta: { public: true },
    // beforeEnter: [ifMainGroup],
    redirect: (route) => ({ name: 'cardapio-cliente', params: route.params }),
    children: [
      {
        name: 'cardapio-cliente',
        path: 'cardapio',
        component: PageHomeCliente,
        // beforeEnter: [needAllParams(['cardapio', 'restaurante'])],

        meta: {
          breadcrumbs: [{ label: 'Home', name: 'cardapio-cliente' }],
          public: true,
        },

        props: (route) => {
          return {
            cardapio: Number(decode(route.params.cardapio)),
            restaurante: Number(decode(route.params.restaurante)),
          }
        },
      },

      {
        path: 'pedidos/:tab?',
        name: 'pedidos-cliente',
        component: PagePedidosCliente,
        meta: {
          breadcrumbs: [{ label: '', name: 'Pedidos' }],
          title: 'Pedidos',
          public: true,
        },
        props: (route) => {
          return {
            cardapio: Number(route.params.cardapio),
            restaurante: Number(route.params.restaurante),
          }
        },
      },

      {
        path: 'perfil',
        name: 'pefil-cliente',
        component: PagePerfilCliente,
        meta: {
          breadcrumbs: [{ label: '', name: 'Perfil' }],
          title: 'Perfil',
        },
        children: [
          {
            path: 'perfil/meus-dados',
            name: 'meus-dados',
            component: PagePerfilCliente,
            meta: {
              title: 'Meus Dados',
            },
            props: (route) => {
              return {
                cardapio: Number(route.params.cardapio),
                restaurante: Number(route.params.restaurante),
              }
            },
          },
        ],
      },
    ],
  },

  {
    path: '/qr-code',
    name: 'generate-qr-code',
    component: PageGeneratorQRCode,
    meta: {
      breadcrumbs: [{ label: 'QR Code', name: 'qr-code' }],
      title: 'QR Code',
    },
  },

  {
    path: '/login/:cardapio?/:restaurante?',
    name: 'login',
    component: PageLogin,
    meta: { transition: 'slide-right', public: true, typeScreen: 'login' },
    props: (route) => {
      return {
        cardapio: Number(route.params.cardapio),
        restaurante: Number(route.params.restaurante),
      }
    },
  },

  {
    path: '/login/password/reset/confirm/:uid/:token/:cardapio?/:restaurante?',
    name: 'password-reset-confirm',
    component: PageLogin, // Replace with the actual component for password reset confirmation
    meta: {
      transition: 'slide-right',
      public: true,
      typeScreen: 'newPassword',
    },
    props: (route) => {
      return {
        cardapio: Number(route.params.cardapio),
        restaurante: Number(route.params.restaurante),
      }
    },
  },

  {
    path: '/design-system',
    component: DesignSystem,
  },
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: BlankPage,
    meta: {
      public: true,
    },
  },
]

export default routes
