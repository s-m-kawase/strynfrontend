import DesignSystem from 'src/pages/DesignSystem/DesignSystem.vue'
import LayoutKanban from 'src/layouts/LayoutKanban.vue'
import PageHome from 'src/pages/Home/PageHome.vue'
import PageKanban from 'src/pages/Kanban/PageKanban.vue'
import PageCardapio from 'src/pages/Cardapio/PageCardapio.vue'
import PagePedidos from 'src/pages/Pedidos/PagePedidos.vue'
import PageFinanceiro from 'src/pages/Financeiro/PageFinanceiro.vue'
import PageLogin from 'src/pages/Login/PageLogin.vue'

const routes = [
  {
    path: '/design-system',
    component: DesignSystem,
  },

  {
    name: 'home',
    path: '/',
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

  {
    path: '/login',
    name: 'login',
    component: PageLogin,
    // meta: { transition: 'slide-right' },
  },

]



export default routes
