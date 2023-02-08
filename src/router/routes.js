import DesignSystem from 'src/pages/DesignSystem/DesignSystem.vue'
import PageHome from 'src/pages/Home/PageHome.vue'
import PageCardapio from 'src/pages/Cardapio/PageCardapio.vue'
import PagePedidos from 'src/pages/Pedidos/PagePedidos.vue'
import PageFinanceiro from 'src/pages/Financeiro/PageFinanceiro.vue'
import PageLogin from 'src/pages/Login/PageLogin.vue'
import PageHomeCliente from 'src/pages/HomeCliente/PageHomeCliente.vue'
import PageSingleProduto from 'src/pages/SingleProduto/PageSingleProduto.vue'
import LayoutAdministrativoVue from 'src/layouts/LayoutAdministrativo.vue'
import LayoutCliente from 'src/layouts/LayoutCliente.vue'
import SelecionarFormaPagamento from 'src/pages/FormaPagamento/PageFormaPagamento.vue'

import PageResumoDeItens from 'src/pages/Sacola/PageResumoDeItens.vue'
import PageSelecioneMesa from 'src/pages/Sacola/PageSelecioneMesa.vue'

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
            { label: 'Cardápio', name: 'cardapio' }],
        },

      },
      {
        name: 'pedidos',
        path: '/pedidos',
        component: PagePedidos,
        meta: {
          breadcrumbs: [
            { label: 'Home', name: 'home' },
            { label: 'Pedidos', name: 'pedidos' }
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
            { label: 'Financeiro', name: 'financeiro' }
          ],
        },
      },
    ]
  },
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
        path: '/produto/:id',
        name: 'produto',
        component: PageSingleProduto,
        meta: {
          breadcrumbs: [
            { label: 'Visão Geral', name: 'visao-geral' },
            { label: 'produto', name: 'produto' },
          ],

          title: 'Produto',
        },
      },
      {
        path: '/resumo',
        name: 'resumo',
        component: PageResumoDeItens,
        meta: {
          breadcrumbs: [
            { label: 'Resumo de itens', name: 'resumo' },
          ],

          title: 'Produto',
        },
      },
      {
        path: '/formapagamento',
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
        path: '/selecioneamesa',
        name: 'mesa',
        component: PageSelecioneMesa,
        meta: {
          breadcrumbs: [
            { label: 'Selecione a mesa', name: 'mesa' },
          ],

          title: 'Produto',
        },
      },
    ]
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
