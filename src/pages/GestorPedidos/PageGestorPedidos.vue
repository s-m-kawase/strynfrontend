<template>
  <div class="gestor-pedidos-page-container !pt-8">
    <div class="main-container">
      <template v-if="!loading.inicial">
        <div class="flex justify-end mb-8">
          <OAtualizar
            :horario-atualizacao="horarioAtualizacao"
            @atualizar="handleClickUpdatePedido"
            :loading="loading.pedidos"
          />
        </div>
        <div class="gestor-pedidos-wrapper" style="min-height: 80vh">
          <section class="section-card col-1">
            <div class="section-card-titulo px-24 pt-24" v-show="$q.screen.gt.md">
              <q-icon
                size="1.5rem"
                name="svguse:/icons.svg#icon-menu-restaurant"
              ></q-icon>
              <h1 class="text-title-3 titulo">Lista de pedidos</h1>
            </div>
            <q-list class="h-full max-h-[calc(100vh_-_179px)] overflow-auto px-24" >
              <template v-if="pedidos.length > 0">
                <div class="mt-24">
                  <CardItemPedido
                    v-for="pedido in pedidos"
                    :pedido="pedido"
                    :key="pedido.id"
                    :active="pedido.id === activeId"
                    @cliquePedido="handleClickPedido"
                  />
                </div>
              </template>

              <NotFound v-else />
            </q-list>
          </section>
          <section class="section-card col-2 !p-24 h-full max-h-[calc(100vh_-_120px)] overflow-auto" v-if="$q.screen.gt.sm">
            <div class="section-card-titulo " v-if="pedidoDetalhe">
              <q-icon
                size="1.5rem"
                name="svguse:/icons.svg#icon-search-text-loupe"
              ></q-icon>
              <h1 class="text-title-3 titulo">Detalhes do pedido</h1>
            </div>

            <PedidoDetalhes
              v-if="pedidoDetalhe"
              :pedidoDetalhe="pedidoDetalhe"
              @alterar-status="handleClickStatusPedido"
            />
            <div
              class="flex flex-col h-full justify-center items-center"
              v-else
            >
              <p class="text-neutral-75 text-title-2">Selecione um pedido</p>
            </div>
            <!-- <q-inner-loading :showing="isLoading">
            <q-spinner color="primary" size="5rem" :thickness="3" />
          </q-inner-loading> -->
          </section>
        </div>
      </template>
      <LottieCozinha v-else />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, provide, watch, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCard from 'components/Card/BaseCard.vue'
import CardItemPedido from 'components/GestorPedidos/CardItemPedido.vue'
import PedidoDetalhes from 'components/GestorPedidos/PedidoDetalhes.vue'
import { useGestorPedidosStore } from 'stores/gestorPedidos/gestorPedidos.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import OAtualizar from 'components/OAtualizar/OAtualizar.vue'
import { format } from 'date-fns'
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'
import NotFound from 'components/NaoEncontrado/NotFound.vue'
import Emitter from 'boot/emitter'
import GLOBAL from 'utils/GLOBAL'
import { useInterval, useIntervalFn } from '@vueuse/core'
import { useUserStore } from 'stores/usuarios/user.store'
import { useQuasar } from 'quasar'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
const { pedidos, loading, activeId, pedidoDetalhe } = storeToRefs(
  useGestorPedidosStore()
)
const { userInteraction } = storeToRefs(useUsuarioStore())

const { getPedidos, alterarStatusPedido } = useGestorPedidosStore()
const { getRestaurante } = useRestauranteStore()

const { restaurante } = storeToRefs(useRestauranteStore())
const { notificationSound } = GLOBAL
const active = ref(false)



const { playSound, openModalInteraction } = notificationSound()

async function handleClickPedido(id) {
  activeId.value = id
  await getPedidos()
}

async function handleClickStatusPedido(id, status) {
  console.log('page gestor', id, status, pedidoDetalhe.value)
  await alterarStatusPedido(
    id,
    status,
    pedidoDetalhe.value.data_atualizacao,
    pedidoDetalhe.value.status
  )
}

watch(
  () => pedidoDetalhe.value?.status_pedido,
  (v) => {
    console.log('watch status pedido', v)
    if (v === 'Pago') {
      setTimeout(async () => {
        await alterarStatusPedido(
          pedidoDetalhe.value.id,
          'Em preparo',
          pedidoDetalhe.value.data_atualizacao,
          pedidoDetalhe.value.status
        )
      }, 500)
      // notificationSound()
    }
  },
  { immediate: true, deep: true }
)

// armazena o id do ultimo pedido da requisicao
const ultimoPedidoID = ref(null)

watch(() => pedidos.value, emitSound, { deep: true })

function emitSound(v) {
  const firstID = v.at()?.id

  if (!ultimoPedidoID.value) {
    ultimoPedidoID.value = firstID
    return
  }
 
  if (firstID > ultimoPedidoID.value) {
   
    playSound()
    ultimoPedidoID.value = firstID
  }
}

const horarioAtualizacao = ref('')

async function atualizarPedidos(idRestaurante) {
 
  controls.value?.pause && controls.value?.pause()

  await getPedidos(idRestaurante)
  
  const dataAtual = new Date()
  const dataFormatada = format(dataAtual, 'dd/MM/yy')
  const horarioFormatado = format(dataAtual, 'HH:mm:ss')
  horarioAtualizacao.value = `${dataFormatada} às ${horarioFormatado}`
  controls.value?.resume && controls.value?.resume()
  
}

async function handleClickUpdatePedido() {
  loading.value.pedidos = true
  await atualizarPedidos(restaurante.value.id)
  loading.value.pedidos = false
}

const controls = ref({})

const startLoopPedidos = () => {
  const intervalControls = useIntervalFn(
    () => atualizarPedidos(restaurante.value.id),
    5000
  )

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
  loading.value.inicial = false
  startLoopPedidos()
})

provide('pedidos', pedidos)
</script>

<style lang="sass" scoped>

body
  --top-size-gestor-pedidos: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.gestor-pedidos-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  // padding-bottom: var(--bottom-size) !important
  padding-top: 3rem
  @media (max-width: 1023px)
    padding-top: 1.25rem
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))

.gestor-pedidos-wrapper
  display: grid
  grid-template-columns: 1fr 1fr
  grid-gap: 1rem
  @media (max-width: 1023px)
    grid-template-columns: 1fr
    grid-gap: 0

  .section-card
    padding: 0
    background: rgb(var(--white))
    border: 1px solid rgba(var(--neutral-30))
    border-radius: 6px
    box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.06)
    &.col-1
      @media (max-width: 1023px)
        background: transparent
        border: none
        box-shadow: none
        padding: 0

    &-titulo
      display: flex
      align-items: center
</style>
