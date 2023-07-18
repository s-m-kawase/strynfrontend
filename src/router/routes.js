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
import { inject, ref } from 'vue'
import { decode } from 'utils/crypto'

// import { useMesaStore } from 'stores/useMesa.store'

const mesaValor = ref('')

function needAllParams(arr) {
  return function (to) {
    const verif = arr.every((i) => !!to.params[i])
    return verif ? true : { name: '404' }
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
        meta: {
          breadcrumbs: [{ label: 'Home', name: 'admin' }],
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
        beforeEnter: [
          needAllParams(['cardapio', 'restaurante']),
        ],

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
      // {
      //   path: '/cliente/formapagamento',
      //   name: 'formapagamento',
      //   component: SelecionarFormaPagamento,
      //   meta: {
      //     breadcrumbs: [
      //       { label: 'Selecionar forma de pagamento', name: 'formapagamento' },
      //     ],

      //     title: 'Produto',

      //   },
      // },
      // {
      //   path: '/cliente/busca',
      //   name: 'busca',
      //   component: PageBusca,
      //   meta: {
      //     breadcrumbs: [{ label: '', name: 'Busca' }],

      //     title: 'Buscar',
      //   },
      // },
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
    path: '/login',
    name: 'login',
    component: PageLogin,
    meta: { transition: 'slide-right', public: true },
  },
  {
    path: '/cliente',
    name: 'cliente',
    component: PageClienteLogin,
    meta: { transition: 'slide-right', public: true },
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
