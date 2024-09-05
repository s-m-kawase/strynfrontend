import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import {ref} from 'vue'
const menuList = ref([
  {
    title: 'Home',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-home-house-price-chart-analytics',
    name: 'admin',
    show: true,
    permission: ['Administrador (Acesso completo)'],
  },
  {
    title: 'Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-Notes',
    name: 'pedidos',
    show: true,
    permission: ['Administrador (Acesso completo)'],
  },
  {
    title: 'Financeiro',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-dollar-cash-circle',
    name: 'financeiro',
    show: true,
    permission: ['Administrador (Acesso completo)'],
  },

  {
    title: 'Cardápio',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-menu-restaurant',
    name: 'cardapio',
    show: true,
    permission: ['Administrador (Acesso completo)'],
  },
  {
    title: 'Gestão de Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-gestor-pedidos',
    name: 'gestor-pedidos',
    show: true,
    permission: ['Administrador (Acesso completo)', 'Caixa', 'Caixa & Cozinha'],
  },
  {
    title: 'Cozinha',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-cozinha',
    name: 'cozinha',
    show: true,
    permission: ['Administrador (Acesso completo)', 'Cozinha', 'Caixa & Cozinha'],
  },
  {
    title: 'Cupons',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-sale',
    name: 'cupons',
    show: true,
    permission: ['Administrador (Acesso completo)'],
  },
  {
    title: 'Visão Cliente',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-mobile',
    name: 'cardapio-cliente',
    show: true,
    permission: ['tudo'],
  },
  {
    title: 'Gerador de QR Code',
    nivel: 0,
    icon: 'qr_code',
    name: 'generate-qr-code',
    show: true,
    permission: ['tudo'],
  },
  {
    title: 'Design System',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-design',
    name: 'design-system',
    show: process.env.NODE_ENV === 'development',
    permission: ['Administrador (Acesso completo)'],
  },
])



const getMenuList = async (user) => {

  function setPermissionInMenu(user) {
    const groups = user?.groups?.map(({name}) => name.toLowerCase())
    const {superGroups} = useUsuarioStore()

    const isSuperGroups = superGroups.some((item) =>
      groups.includes(item.toLowerCase())
    )

    groups.map((group) => {
      menuList.value = menuList.value.map((i) => {
        const permitido = !!i.permission?.filter(
          (p) => p.toLowerCase() === group
        ).length

        if (isSuperGroups || user?.is_superuser) {
          i.hidden = false
        } else {
          i.hidden = !permitido
        }

        return i
      })
      return group
    })
  }

  setPermissionInMenu(user)

  return menuList.value
}


console.log(process.env.NODE_ENV)

export {menuList,  getMenuList}
