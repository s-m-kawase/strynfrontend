<template>
  <div class="cozinha-page-container">
    <div class="main-container">
      <template v-if="!loading.inicial">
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
              @atualizar="handleClickUpdatePedido"
              :loading="loading.pedidosCozinha"
            />
          </div>
        </div>
        <div class="mt-24">
          <Carousel v-bind="settings">
            <Slide v-for="pedido in pedidos" :key="pedido.id">
              <CardCozinha
                :horarioEntrega="horarioEntrega"
                :pedido="pedido"
                class="w-full"
                :situacaoPedido="pedido.situacaoPedido"
                @atualizar-status="handleClickButtonPedido"
                @atualizar-item-pedido="
                  (id, status) =>
                    handleClickStatusItemPedido(pedido, id, status)
                "
              />
            </Slide>
          </Carousel>
        </div>
      </template>
      <LottieCozinha v-else />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted, provide } from 'vue'
import CardCozinha from 'components/Cozinha/CardCozinha.vue'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import { useCozinhaStore } from 'stores/cozinha/cozinha.store'
import 'vue3-carousel/dist/carousel.css'
import OButton from 'components/Button/OButton.vue'
import { storeToRefs } from 'pinia'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import GLOBAL from 'utils/GLOBAL.js'
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'

import { format } from 'date-fns'
import OAtualizar from 'components/OAtualizar/OAtualizar.vue'
import { Notify, useQuasar } from 'quasar'
import { useIntervalFn } from '@vueuse/core'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
const { notificationSound } = GLOBAL
const { statusPedido, pedidosCozinha, loading } = storeToRefs(useCozinhaStore())
const { playSound, openModalInteraction } = notificationSound()

const { alterarStatusPedido, getPedidosCozinha, alterarStatusItemPedido } =
  useCozinhaStore()
const { userInteraction } = storeToRefs(useUsuarioStore())
const { getRestaurante } = useRestauranteStore()
const horarioAtualizacao = ref('')

const horarioEntrega = ref(null)

const pedidos = ref([])
const activeTab = ref('Na fila')

const habilitado = ref(false)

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

const isLoading = ref(false)

/**
 * @summary Gerencia o horário de entrega dos pedidos
 * @param {Array} arrPedidos
 */

function gerirHorarioPedidos(arrPedidos) {
  // checar quanto tempo passou desde a última atualização
  const pedidos = arrPedidos.forEach((pedido, index) => {
    if (
      pedido.status_pedido === 'Aguardando Preparo' ||
      pedido.status_pedido === 'Em preparo'
    ) {
      const ultimaAtualizacaoStatus = new Date(
        pedido.hora_status_aguardando_preparo
      )
      // Defina os horários como objetos Date
      const startTime = new Date(ultimaAtualizacaoStatus)
      const endTime = new Date()
      // Calcule a diferença em milissegundos
      const timeDifferenceInMillis = endTime - startTime
      // Converta a diferença para minutos
      const timeDifferenceInMinutes = timeDifferenceInMillis / (1000 * 60)

      if (
        timeDifferenceInMinutes <
        GLOBAL.converterHoraParaMinutos(pedido.restaurante_read.tempo_ideal)
      ) {
        arrPedidos[index].situacaoPedido = 'tempo_ideal'
      } else if (
        timeDifferenceInMinutes <
        GLOBAL.converterHoraParaMinutos(pedido.restaurante_read.tempo_medio)
      ) {
        arrPedidos[index].situacaoPedido = 'tempo_medio'
      } else if (
        timeDifferenceInMinutes <
        GLOBAL.converterHoraParaMinutos(pedido.restaurante_read.tempo_limite)
      ) {
        arrPedidos[index].situacaoPedido = 'tempo_limite'
      } else {
        arrPedidos[index].situacaoPedido = 'tempo_atrasado'
      }
    }
  })
}

/**
 * @summary Busca todos os pedidos do cliente
 */
async function atualizarPedidos() {
  controls.value?.pause && controls.value?.pause()
  await getPedidosCozinha()
  // console.log(oldPedidosLength, pedidosCozinha?.value?.length)
  // verificaNovoPedido(oldPedidosLength, pedidosCozinha?.value?.length)
  const dataAtual = new Date()
  const dataFormatada = format(dataAtual, 'dd/MM/yy')
  const horarioFormatado = format(dataAtual, 'HH:mm:ss')
  horarioAtualizacao.value = `${dataFormatada} às ${horarioFormatado}`
  controls.value?.resume && controls.value?.resume()
}

function handleClickTab(tab) {
  activeTab.value = tab
  statusPedido.value = tab
}

async function handleClickButtonPedido(id, val) {
  await alterarStatusPedido(id, val, statusPedido.value)
}

async function handleClickUpdatePedido() {
  loading.value.pedidosCozinha = true
  await atualizarPedidos()
  loading.value.pedidosCozinha = false
}

watch(
  () => pedidos.value,
  (v) => {
    gerirHorarioPedidos(v)
  }
)

// armazena o id do ultimo pedido da requisicao
const ultimoPedidoID = ref(null)

watch(() => pedidos.value, emitSound, { deep: true })

function emitSound(v) {
  const firstID = v.slice(-1)[0]?.id

  if (!ultimoPedidoID.value) {
    ultimoPedidoID.value = firstID
    return
  }

  if (firstID !== ultimoPedidoID.value) {
    playSound()
    ultimoPedidoID.value = firstID
  }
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

async function handleClickStatusItemPedido(pedido, id, status) {
  if (pedido.status_pedido !== 'Em preparo') return
  await alterarStatusItemPedido(id, status)
  await atualizarPedidos()
}
const controls = ref({})
const startLoopPedidos = () => {
  const intervalControls = useIntervalFn(() => atualizarPedidos(), 5000)

  controls.value = { ...intervalControls.value }
}

onUnmounted(() => {
  controls.value?.pause && controls.value?.pause()
})
const $q = useQuasar()
onMounted(async () => {
  if (!userInteraction.value) openModalInteraction($q)
  loading.value.inicial = true
  await getRestaurante()
  await atualizarPedidos()
  statusPedido.value = activeTab.value
  loading.value.inicial = false

  startLoopPedidos()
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
  padding-bottom: 0 !important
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
