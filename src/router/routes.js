import DesignSystem from 'src/pages/DesignSystem/DesignSystem.vue'
import LayoutKanban from 'src/layouts/LayoutKanban.vue'
import PageHome from 'src/pages/Home/PageHome.vue'
import PageKanban from 'src/pages/Kanban/PageKanban.vue'
import PageCardapio from 'src/pages/Cardapio/PageCardapio.vue'
import PagePedidos from 'src/pages/Pedidos/PagePedidos.vue'
import PageFinanceiro from 'src/pages/Financeiro/PageFinanceiro.vue'

const routes = [
  {
    path: '/design-system',
    component: DesignSystem,
  },

  {
    path: '/',
    component: PageHome,

  },

  {
    path: '/cardapio',
    component: PageCardapio,

  },
  {
    path: '/pedidos',
    component: PagePedidos,
  },
  {
    path: '/financeiro',
    component: PageFinanceiro,
  },

  {
    path: '/kanban',
    redirect: '/kanban/1/board'
  },
  {
    path: '/kanban/:id',
    component: LayoutKanban,

    children: [
      {
        path: 'board',
        component: PageKanban,
      },
    ],
  },
]



export default routes
