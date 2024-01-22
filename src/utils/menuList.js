const menuList = [
  {
    title: 'Home',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-home-house-price-chart-analytics',
    name: 'admin',
    show: true,
    permission: ['cozinha', 'gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-Notes',
    name: 'pedidos',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Financeiro',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-dollar-cash-circle',
    name: 'financeiro',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },

  {
    title: 'Cardápio',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-menu-restaurant',
    name: 'cardapio',
    show: true,
    permission: ['cozinha', 'gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Gestão de Pedidos',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-gestor-pedidos',
    name: 'gestor-pedidos',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Cozinha',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-cozinha',
    name: 'cozinha',
    show: true,
    permission: ['cozinha', 'gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Cupons',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-sale',
    name: 'cupons',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Visão Cliente',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-mobile',
    name: 'cardapio-cliente',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Gerador de QR Code',
    nivel: 0,
    icon: 'qr_code',
    name: 'generate-qr-code',
    show: true,
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
  {
    title: 'Design System',
    nivel: 0,
    icon: 'svguse:/icons.svg#icon-design',
    name: 'design-system',
    show: process.env.NODE_ENV === 'development',
    permission: ['gestor de pedidos', 'gestor restaurante'],
  },
]

console.log(process.env.NODE_ENV)

export default menuList
