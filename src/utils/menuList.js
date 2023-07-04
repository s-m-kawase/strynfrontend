const menuList = [
  {
    title: 'Home',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-home-house-price-chart-analytics',
    href: '/admin',
    show: true,
  },
  {
    title: 'Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-Notes',
    href: '/pedidos',
    show: true,
  },
  {
    title: 'Financeiro',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-dollar-cash-circle',
    href: '/financeiro',
    show: true,
  },

  {
    title: 'Cardápio',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-menu-restaurant',
    href: '/cardapio',
    show: true,
  },
  {
    title: 'Gestão de Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-gestor-pedidos',
    href: '/gestor-pedidos',
    show: true,
  },
  {
    title: 'Cozinha',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-cozinha',
    href: '/cozinha',
    show: true,
  },
  {
    title: 'Visão Cliente',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-mobile',
    href: '/cliente',
    show: true,
  },
  {
    title: 'Gerador de QR Code',
    nivel: 0,
    icon: 'qr_code',
    href: '/qr-code',
    show: true,
  },
  {
    title: 'Design System',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-design',
    href: '/design-system',
    show: process.env.NODE_ENV === 'development',
  },
]

console.log(process.env.NODE_ENV)

export default menuList
