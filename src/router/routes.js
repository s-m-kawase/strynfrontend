import DesignSystem from 'src/pages/DesignSystem/DesignSystem.vue'
import PageHome from 'src/pages/Home/PageHome.vue'
import PageCardapio from 'src/pages/Cardapio/PageCardapio.vue'
import PagePedidos from 'src/pages/Pedidos/PagePedidos.vue'
import PageFinanceiro from 'src/pages/Financeiro/PageFinanceiro.vue'
import PageLogin from 'src/pages/Login/PageLogin.vue'
import PageHomeCliente from 'src/pages/HomeCliente/PageHomeCliente.vue'
import LayoutAdministrativoVue from 'src/layouts/LayoutAdministrativo.vue'
import LayoutCliente from 'src/layouts/LayoutCliente.vue'
import SelecionarFormaPagamento from 'src/pages/FormaPagamento/PageFormaPagamento.vue'
import PageBusca from 'src/pages/Busca/PageBusca.vue'
import PagePedidosCliente from 'src/pages/PedidosCliente/PagePedidosCliente.vue'
import PagePerfilCliente from 'src/pages/PerfilCliente/PagePerfilCliente.vue'
import PageGestorPedidos from 'src/pages/GestorPedidos/PageGestorPedidos.vue'
import PageCozinha from 'src/pages/Cozinha/PageCozinha.vue'
import BlankPage from 'src/pages/BlankPage/BlankPage.vue'
import PageGeneratorQRCode from 'src/pages/GeneratorQRCode/PageGeneratorQRCode.vue'
import ModalSacolaResumoItem from 'src/components/ModaisVisaoCliente/ModalSacolaResumoItem.vue'
import PageClienteLogin from 'pages/ClienteLogin/PageClienteLogin.vue'
import PageCupom from 'pages/Cupom/PageCupom.vue'
import { inject, ref } from 'vue'
import { decode } from 'utils/crypto'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { usePermissions } from 'stores/usuarios/permissoes.store'
import router from '.'

// import { useMesaStore } from 'stores/useMesa.store'

function needAllParams(arr) {
  return function (to) {
    const verif = arr.every((i) => !!to.params[i])
    return verif ? true : { name: '404' }
  }
}

// async function listPermissions() {
//   const { getAllPermissions, setPermissions } = usePermissions()
//   try {
//     const response = await getAllPermissions(100, 0)
//     setPermissions(response.results)
//   } catch (error) {
//     console.log(error)
//   }
//   // const response = await getAllPermissions(100, 0)
//   // setPermissions(response.results)
// }

// async function ifSuperUser(route, from) {
//   const usuarioStore = useUsuarioStore()
//   const usuarioLogado = usuarioStore.usuarioLogado

//   if (!usuarioLogado?.usuario?.id) {
//     await usuarioStore.getUsuarioLogado()
//   }

//   const isSuperUser = usuarioLogado?.usuario.is_superuser

//   if (isSuperUser) {
//     return true
//   }

//   return { name: '404' }
// }

async function ifSuperUser(to, from, next) {
  const usuarioStore = useUsuarioStore()
  const usuarioLogado = usuarioStore.usuarioLogado
  const { getAllPermissions, setPermissions } = usePermissions()

  if (!usuarioLogado.usuario.id) {
    await usuarioStore.getUsuarioLogado()
  }
  
  // this permission limit & offset count needs to be fixed later
  // add try-catch block later
  const response = await getAllPermissions(400, 0)
  setPermissions(response.results)

  const permissionsMapping = {}

  const permissions = response.results

  // filter permissions according to user_permissions
  const filteredPermissions = permissions.filter((permission) => {
    return usuarioLogado?.usuario?.user_permissions?.includes(permission.id)
      ? permission
      : null
  }).map((permission) => {
    return {
      id: permission.id,
      codename: permission.codename,
    }
  })

  permissions.forEach((permission) => {
    permissionsMapping[permission.codename] = permission.id;
  });

  // Define the content type based on your logic
  const contentType = 1;

  // Define the required actions for the specific route
  const actions = ['add', 'change', 'delete', 'view'];

  // Create the requiredCodenames based on content type and route name
  const requiredCodenames = actions.map((action) => `${action}_${to.name}`);

  // check if theres "admin" in the requiredCodenames
  const isAdmin = requiredCodenames.some((codename) => codename.includes('admin'));

  // if theres "admin" in the requiredCodenames, check if the user is superuser
  if (isAdmin && usuarioLogado?.usuario?.is_superuser) {
    next();
  }

  // Check if the user has any of the required permissions
  const userHasPermission = requiredCodenames.some((codename) => {
    const requiredPermissionId = permissionsMapping[codename];
    return usuarioLogado?.usuario?.user_permissions?.includes(requiredPermissionId);
  });

  console.log('req', {
    requiredCodenames,
    userHasPermission,
  });

  if (userHasPermission || usuarioLogado?.usuario?.is_superuser) {
    next();
  } else {
    next({ name: '404' });
  }

  // const requiredPermissionCodename = to.meta.requiredPermissionCodename;

  // // Check if the user has the required permission
  // const requiredPermissionId = permissionsMapping[requiredPermissionCodename];
  // const userHasPermission = usuarioLogado?.usuario?.user_permissions
  //   ?.includes(requiredPermissionId);

  // console.log('perm', requiredPermissionId);

  // if (userHasPermission || usuarioLogado?.usuario?.is_superuser) {
  //   // User has the required permission or is a superuser
  //   next();
  // } else {
  //   // User doesn't have the required permission, redirect to 404 or another route
  //   next({ name: '404' });
  // }

  // map permissions to route names
  // filteredPermissions.forEach((permission) => {
  //   permissionsMapping[permission.codename] = permission.id
  // })

  // console.log('perm', {
  //   permissionsMapping,
  // });

  // // check if user is superuser
  // if (usuarioLogado?.usuario?.is_superuser) {
  //   console.log('caiu aq', usuarioLogado?.usuario?.is_superuser);
  //   next()
  // }

  // next({ name: '404' })
}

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
          codename: 'view_cardapio',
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
          codename: 'view_pedido',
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
