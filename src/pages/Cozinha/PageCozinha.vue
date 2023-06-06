<template>
  <div class="cozinha-page-container">
    {{ pedidosCliente.itens_read }}
    {{ statusPedido }}
    <div class="main-container">
      <div class="tabs flex items-center mt-20">
        <OButton class="btn-tab mr-8" size="md" :class="{ ativo: activeTab === 'fila'}" @click="handleClickTab('fila')">Na fila</OButton>
        <OButton class="btn-tab mr-8" size="md" :class="{ ativo: activeTab === 'concluidos'}" @click="handleClickTab('concluidos')">Concluídos</OButton>
        <OButton class="btn-tab" size="md" :class="{ ativo: activeTab === 'cancelados'}" @click="handleClickTab('cancelados')">Cancelados</OButton>
      </div>
      <div class="mt-24">
        <Carousel v-bind="settings">
          <Slide v-for="pedido in pedidosCliente" :key="pedido.id">
            <CardCozinha :pedido="pedido" class="w-full" @atualizar-status="handleClickButtonPedido" />
          </Slide>
        </Carousel>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CardCozinha from 'components/Cozinha/CardCozinha.vue'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import { useCozinhaStore } from 'stores/cozinha/cozinha.store'
import 'vue3-carousel/dist/carousel.css'
import OButton from 'components/Button/OButton.vue'
import { storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'


const { pedidosCliente, statusPedido } = storeToRefs(useCozinhaStore());

const {atualizarStatusPedido} = useCozinhaStore();

const {getPedidosCliente} = usePedidosClientesStore();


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
    status_pedido: 'Concluído',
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
    status_pedido: 'Em preparo',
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

const activeTab = ref('fila');


function handleClickTab(tab){
  activeTab.value = tab;
  statusPedido.value = tab;
}

function handleClickButtonPedido(id, val){
  console.log(id,val)
  atualizarStatusPedido(id, val);
}


onMounted(()=>{
  getPedidosCliente();
  statusPedido.value = activeTab.value;
})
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
  &:not(:first-child)
    padding-left: .5rem


.carousel
  text-align: initial


.btn-tab
  border: 1px solid rgba(1, 7, 27, 0.1)
  color: rgba(var(--neutral-70),1)
  background: rgba(var(--white),1)
  border-radius: 3px
  transition: .3s cubic-bezier(.25, .8, .5, 1) 
  &.ativo, &:hover
    border-color: rgba(var(--primary-pure),1)
    color: rgba(var(--primary-pure),1)
    background: rgba(var(--primary-pure),.1)


</style>
