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
// import router from '.'

// import { useMesaStore } from 'stores/useMesa.store'

function needAllParams(arr) {
  return function (to) {
    const verif = arr.every((i) => !!to.params[i])
    return verif ? true : { name: '404' }
  }
}

// async function ifSuperUser(route, from) {}

function hasPermissions(route, usuarioLogado) {}

function getPermissionId(codeName) {}


function hasPermission(route, usuarioLogado) {
  if (route.name) {
    const permissionId = getPermissionIdByRouteName(route.name);
    console.log(permissionId);
    // return usuarioLogado.usuario.permissions_by_user.includes(permissionId);
  }

  return true;
}

function getPermissionIdByRouteName(routeName) {
  return parseInt(routeName.replace(/\D/g, ''), 10);
}

async function ifSuperUser(to, from, next) {
  const usuarioStore = useUsuarioStore()
  const usuarioLogado = usuarioStore.usuarioLogado

  if (hasPermission(to, usuarioLogado)) {
    next();
  } else {
    next("/login");
  }
}

// async function ifSuperUser(route, from) {
//   const permissoesStore = usePermissions()
//   const { permissoes, getAllPermissions } = permissoesStore
//   const usuarioStore = useUsuarioStore()
//   const usuarioLogado = usuarioStore.usuarioLogado
//   const user_permissions = usuarioLogado?.groups

//   const permissionsResponse = await getAllPermissions(100, 0)

//   console.log(permissionsResponse);

//   if (!usuarioLogado?.usuario?.id) {
//     await usuarioStore.getUsuarioLogado()
//   }

//   console.log(usuarioLogado);
//   // const isSuperUser = usuarioLogado?.usuario.is_superuser
//   const isActive = usuarioLogado?.usuario.is_active

//   if (!isActive) {
//     return { name: '404' }
//   }

//   return true
// }

// async function ifSuperUser(route, from) {
//   const permissoesStore = usePermissions()
//   const { permissoes, getAllPermissions } = permissoesStore
//   const usuarioStore = useUsuarioStore()
//   const usuarioLogado = usuarioStore.usuarioLogado
//   const user_permissions = usuarioLogado?.usuario?.groups

//   console.log('user_permissions', usuarioLogado);

//   if (!usuarioLogado?.usuario?.id) {
//     await usuarioStore.getUsuarioLogado()
//   }

//   const isSuperUser = usuarioLogado?.usuario.is_superuser
//   const isActive = usuarioLogado?.usuario.is_active

//   if (!isActive) {
//     return { name: '404' }
//   }

//   if (isSuperUser) {
//     return true
//   }

//   const permissionsResponse = await getAllPermissions(100, 0)

//   const permissions = permissionsResponse.results

//   console.log('results', permissions);

//   const permissionsUser = permissions.filter((p) => {
//     return user_permissions.some((up) => up.id === p.id)
//   })

//   console.log('permissionsUser', permissionsUser);

//   const permissionsUserCodenames = permissionsUser.map((p) => p.codename)

//   const routeCodename = route.meta.codename

//   if (routeCodename && !permissionsUserCodenames.includes(routeCodename)) {
//     return { name: '404' }
//   }

//   return true
// }

const routes = [
  {
    path: '/',
    component: LayoutAdministrativoVue,
    redirect: '/admin',
    beforeEnter: [ifSuperUser],
    children: [
      {
        name: 'admin',
        path: '/admin',
        component: PageHome,
        meta: {
          breadcrumbs: [{ label: 'Home', name: 'admin' }],
          isAdmin: true,
        },
      },
      {
        name: 'cardapio',
        path: '/cardapio',
        component: PageCardapio,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cardápio', name: 'cardapio' },
          ],
          isAdmin: true,
          codename: 'cardapio',
        },
      },
      {
        name: 'pedidos',
        path: '/pedidos',
        component: PagePedidos,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Pedidos', name: 'pedidos' },
          ],
          isAdmin: true,
          codename: 'pedido',
        },
      },
      {
        name: 'cupons',
        path: '/cupons',
        component: PageCupom,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cupons', name: 'cupons' },
          ],
          isAdmin: true,
          codename: 'cupom',
        },
      },
      {
        name: 'financeiro',
        path: '/financeiro',
        component: PageFinanceiro,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Financeiro', name: 'financeiro' },
          ],
          isAdmin: true,
        },
      },
      {
        name: 'gestor-pedidos',
        path: '/gestor-pedidos',
        component: PageGestorPedidos,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Gestor de Pedidos', name: 'gestor-pedidos' },
          ],
          isAdmin: true,
        },
      },
      {
        name: 'cozinha',
        path: '/cozinha',
        component: PageCozinha,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'admin' },
            { label: 'Cozinha', name: 'cozinha' },
          ],
          isAdmin: true,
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
    redirect: (route) => ({ name: 'cardapio-cliente', params: route.params }),
    children: [
      {
        name: 'cardapio-cliente',
        path: 'cardapio',
        component: PageHomeCliente,
        beforeEnter: [needAllParams(['cardapio', 'restaurante'])],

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
