<template>
  <div class="cozinha-page-container">
    <div class="main-container">
      <div class="flex items-center justify-between mt-20">
        <div class="tabs flex items-center">
          <OButton
            class="btn-tab mr-8"
            size="md"
            :class="{ ativo: activeTab === 'Na fila' }"
            @click="handleClickTab('Na fila')"
            >Na fila</OButton
          >
          <OButton
            class="btn-tab mr-8"
            size="md"
            :class="{ ativo: activeTab === 'Concluído' }"
            @click="handleClickTab('Concluído')"
            >Concluídos</OButton
          >
          <OButton
            class="btn-tab"
            size="md"
            :class="{ ativo: activeTab === 'Cancelado' }"
            @click="handleClickTab('Cancelado')"
            >Cancelados</OButton
          >
        </div>
        <div class="ml-32 flex items-center">
          <OAtualizar
            :horario-atualizacao="horarioAtualizacao"
            @atualizar="atualizarPedidos"
          />
        </div>
      </div>
      <div class="mt-24">
        <Carousel v-bind="settings">
          <Slide v-for="pedido in pedidos" :key="pedido.id">
            <CardCozinha
              :pedido="pedido"
              class="w-full"
              @atualizar-status="handleClickButtonPedido"
            />
          </Slide>
        </Carousel>
      </div>
    </div>
  </div>
  {{ colorBadge }}
</template>

{ subtotal: 100,00, taxa_servico: { porcentagem_taxa: 0.1, total_taxa: 10,00 },
total: 110,00 }

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue'
import CardCozinha from 'components/Cozinha/CardCozinha.vue'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import { useCozinhaStore } from 'stores/cozinha/cozinha.store'
import 'vue3-carousel/dist/carousel.css'
import OButton from 'components/Button/OButton.vue'
import { storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { format } from 'date-fns'
import OAtualizar from 'components/OAtualizar/OAtualizar.vue'

const { statusPedido, pedidosCozinha } = storeToRefs(useCozinhaStore())

const { alterarStatusPedido, getPedidosCozinha } = useCozinhaStore()

const { colorBadge } = storeToRefs(usePedidosClientesStore())

const horarioAtualizacao = ref('')

const interval = 5000 // Intervalo de tempo em milissegundos
const timer = ref(null)

/**
 * @summary Busca todos os pedidos do cliente
 */

async function atualizarPedidos() {
  await getPedidosCozinha()
  const dataAtual = new Date()
  const dataFormatada = format(dataAtual, 'dd/MM/yy')
  const horarioFormatado = format(dataAtual, 'HH:mm:ss')
  horarioAtualizacao.value = `${dataFormatada} às ${horarioFormatado}`
}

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


const pedidos = ref([])
const activeTab = ref('Na fila')

function handleClickTab(tab) {
  activeTab.value = tab
  statusPedido.value = tab
}

async function handleClickButtonPedido(id, val) {
  alterarStatusPedido(id, val)
}

watch(
  () => pedidosCozinha.value,
  (v) => {
    if (!v) return
    pedidos.value = v.filter((pedido) => {
      if (statusPedido.value === 'Na fila') {
        return (
          pedido.status_pedido === 'Aguardando Preparo' ||
          pedido.status_pedido === 'Em preparo'
        )
      } else if (statusPedido.value === 'Cancelado') {
        console.log(pedido.status_pedido, pedido)

        return (
          pedido.status_pedido === 'Cancelado' ||
          pedido.status_pedido === 'Estornado'
        )
      }
      return pedido.status_pedido === statusPedido.value
    })
  }
)

watch(
  () => statusPedido.value,
  (v) => {
    pedidos.value = pedidosCozinha.value?.filter((pedido) => {
      if (v === 'Na fila') {
        return (
          pedido.status_pedido === 'Aguardando Preparo' ||
          pedido.status_pedido === 'Em preparo'
        )
      } else if (statusPedido.value === 'Cancelado') {
        return (
          pedido.status_pedido === 'Cancelado' ||
          pedido.status_pedido === 'Estornado'
        )
      }
      return pedido.status_pedido === statusPedido.value
    })
  }
)

const startAPICalls = () => {
  timer.value = setInterval(atualizarPedidos, interval)
}

const stopAPICalls = () => {
  clearInterval(timer.value)
}

onUnmounted(() => {
  stopAPICalls()
})

onMounted(() => {
  atualizarPedidos()
  statusPedido.value = activeTab.value
  startAPICalls()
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
