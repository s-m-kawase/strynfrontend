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
import PageSucesso from 'src/pages/Sucesso/PageSucesso.vue'

// import PageSelecioneMesa from 'src/components/Modal/ModalSacolaPagamento.vue'
import ModalSacolaResumoItem from 'src/components/Modal/ModalSacolaResumoItem.vue'

const routes = [
  {
    path: '/',
    component: LayoutAdministrativoVue,
    redirect: '/home',
    children: [
      {
        name: 'home',
        path: '/home',
        component: PageHome,
        meta: {
          breadcrumbs: [{ label: 'Home', name: 'home' }],
        },
      },
      {
        name: 'cardapio',
        path: '/cardapio',
        component: PageCardapio,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'home' },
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
            { label: 'Home', name: 'home' },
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
            { label: 'Home', name: 'home' },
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
            { label: 'Home', name: 'home' },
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
            { label: 'Home', name: 'home' },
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
    path: '/cliente',
    component: LayoutCliente,
    children: [
      {
        name: 'visao-geral',
        path: '/cliente/visao-geral',
        component: PageHomeCliente,
        meta: {
          breadcrumbs: [{ label: 'Visão Geral', name: 'visao-geral' }],
        },
      },
      {
        path: '/cliente/formapagamento',
        name: 'formapagamento',
        component: SelecionarFormaPagamento,
        meta: {
          breadcrumbs: [
            { label: 'Selecionar forma de pagamento', name: 'formapagamento' },
          ],

          title: 'Produto',
        },
      },
      {
        path: '/cliente/busca',
        name: 'busca',
        component: PageBusca,
        meta: {
          breadcrumbs: [{ label: '', name: 'Busca' }],

          title: 'Buscar',
        },
      },
      {
        path: '/cliente/pedidos',
        name: 'pedidos-cliente',
        component: PagePedidosCliente,
        meta: {
          breadcrumbs: [{ label: '', name: 'Pedidos' }],

          title: 'Pedidos',
        },
      },
      {
        path: '/cliente/perfil',
        name: 'pefil',
        component: PagePerfilCliente,
        meta: {
          breadcrumbs: [{ label: '', name: 'Perfil' }],

          title: 'Perfil',
        },
      },
      {
        path: '/cliente/sucesso',
        name: 'sucesso',
        component: PageSucesso,
        meta: {
          breadcrumbs: [{ label: '', name: 'Perfil' }],

          title: 'Sucesso',
        },
      },
      // {
      //   path: '/cliente/resumo',
      //   name: 'resumo',
      //   component: PageResumoDeItens,
      //   meta: {
      //     breadcrumbs: [{ label: 'Resumo de itens', name: 'resumo' }],

      //     title: 'Produto',
      //   },
      // },

      /*   {
        path: '/sacola/resumo/:id',
        name: 'resumo',
        component: ModalSacolaResumoItem,

        meta: {
          breadcrumbs: [{ label: 'Selecione a mesa', name: 'mesa' }],

          title: 'Produto',
        },
      }, */
      /* {
        path: '/sacola/pagamento/:id',
        name: 'sacola',
        component: ModalSacolaResumoItem,
        meta: {
          breadcrumbs: [{ label: 'Selecione a mesa', name: 'mesa' }],

          title: 'Produto',
        },
      }, */
    ],
  },

  {
    path: '/login',
    name: 'login',
    component: PageLogin,
    // meta: { transition: 'slide-right' },
  },

  {
    path: '/design-system',
    component: DesignSystem,
  },
]

export default routes
