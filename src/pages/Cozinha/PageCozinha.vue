<template>
  <div class="cozinha-page-container">
    <div class="main-container">
      <Carousel v-bind="settings">
        <Slide v-for="pedido in pedidos" :key="pedido.id">
          <CardCozinha :pedido="pedido" class="w-full" />
        </Slide>
      </Carousel>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CardCozinha from 'components/Cozinha/CardCozinha.vue'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

import 'vue3-carousel/dist/carousel.css'
const settings = {
  itemsToShow: 1.2,
  snapAlign: 'center',
  showArrows: false,
  breakpoints: {
    300: {
      itemsToShow: 1,
    },

    // 700px and up
    599: {
      itemsToShow: 2.2,
      snapAlign: 'start',
    },
    // 1024 and up
    1023: {
      itemsToShow: 3.5,
      snapAlign: 'start',
    },
    1439: {
      itemsToShow: 4.5,
      snapAlign: 'start',
    },
    2000: {
      itemsToShow: 5.5,
      snapAlign: 'start',
    },
  },
}
const slide = ref(1)
const pedidos = ref([
  {
    id: 0,
    num_mesa: 1,
    status_pedido: 'Pendente',
    nome_cliente: 'João Vitor',
    numero_pedido: '#151',
    itens_pedido: [
      {
        id: 0,
        status: 'Preparar',
        itens: [
          {
            id: 0,
            nome: 'Estrogonoff de frango com arroz e batata a dorê!',
            quantidade: 1,
          },
          {
            id: 1,
            nome: 'Bobó de camarão com arroz e batata a dorê!',
            quantidade: 2,
          },
          {
            id: 2,
            nome: 'Picanha com arroz e batata a dorê!',
            quantidade: 5,
          },
        ],
      },
      {
        id: 1,
        status: 'Bebidas',
        itens: [
          {
            id: 0,
            nome: 'Coca Cola 2,5l',
            quantidade: 1,
          },
        ],
      },
    ],
  },
  {
    id: 1,
    num_mesa: 3,
    status_pedido: 'Pendente',
    nome_cliente: 'Maria Silva',
    numero_pedido: '#152',
    itens_pedido: [
      {
        id: 0,
        status: 'Preparar',
        itens: [
          {
            id: 0,
            nome: 'Filé mignon ao molho madeira com purê de batatas',
            quantidade: 2,
          },
          {
            id: 1,
            nome: 'Peixe grelhado com legumes',
            quantidade: 1,
          },
        ],
      },
      {
        id: 1,
        status: 'Bebidas',
        itens: [
          {
            id: 0,
            nome: 'Suco de laranja natural',
            quantidade: 2,
          },
          {
            id: 1,
            nome: 'Água mineral sem gás',
            quantidade: 1,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    num_mesa: 5,
    status_pedido: 'Pendente',
    nome_cliente: 'Carlos Oliveira',
    numero_pedido: '#153',
    itens_pedido: [
      {
        id: 0,
        status: 'Preparar',
        itens: [
          {
            id: 0,
            nome: 'Lasanha de frango',
            quantidade: 1,
          },
        ],
      },
      {
        id: 1,
        status: 'Bebidas',
        itens: [
          {
            id: 0,
            nome: 'Cerveja Heineken Long Neck',
            quantidade: 3,
          },
          {
            id: 1,
            nome: 'Caipirinha de limão',
            quantidade: 2,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    num_mesa: 4,
    status_pedido: 'Pendente',
    nome_cliente: 'Carlos Oliveira',
    numero_pedido: '#152',
    itens_pedido: [
      {
        id: 0,
        status: 'Preparar',
        itens: [
          {
            id: 0,
            nome: 'Lasanha de frango',
            quantidade: 1,
          },
        ],
      },
      {
        id: 1,
        status: 'Bebidas',
        itens: [
          {
            id: 0,
            nome: 'Cerveja Heineken Long Neck',
            quantidade: 3,
          },
          {
            id: 1,
            nome: 'Caipirinha de limão',
            quantidade: 2,
          },
        ],
      },
    ],
  },
  {
    id: 4,
    num_mesa: 2,
    status_pedido: 'Pendente',
    nome_cliente: 'Carlos Oliveira',
    numero_pedido: '#160',
    itens_pedido: [
      {
        id: 0,
        status: 'Preparar',
        itens: [
          {
            id: 0,
            nome: 'Lasanha de frango',
            quantidade: 1,
          },
        ],
      },
      {
        id: 1,
        status: 'Bebidas',
        itens: [
          {
            id: 0,
            nome: 'Cerveja Heineken Long Neck',
            quantidade: 3,
          },
          {
            id: 1,
            nome: 'Caipirinha de limão',
            quantidade: 2,
          },
        ],
      },
    ],
  },
])
</script>

<style lang="sass">

body
  --top-size-cozinha: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.cozinha-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  padding-top: 3rem
  @media (max-width: 1023px)
    padding-top: 1.25rem
  .main-container
    max-width: 100%



.carousel__track
  align-items: flex-start

.carousel__slide
  padding: 8px


.carousel
  text-align: initial
</style>
