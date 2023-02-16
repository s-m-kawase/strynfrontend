<template>
  <div
    class="pedidos-page-container"
    style="padding-top: var(--top-size-pedidos)"
  >
    <div class="main-container">
      <div class="border border-neutral-30 rounded-md overflow-hidden">
        <the-header-pedidos />
        <div class="bg-white border-t border-neutral-30 py-28 pb-24 px-24">
          <TabelaPedidos
            :rows="pedidos"
            @modalPedido="(id) => handleOpenModal(id)"
          />
        </div>
      </div>
    </div>
  </div>
  <ModalPedido
    ref="modal"
    :position="position"
    v-model="modalPedidoViewIsOpen"
    :id="idAtivo"
  />
  <!-- <router-link to="/"></router-link> -->
</template>

<script setup>
import { ref, onMounted, watch, provide } from 'vue'
import { storeToRefs } from 'pinia'
import TheHeaderPedidos from 'src/components/Pedidos/HeaderPedidos/TheHeaderPedidos.vue'
import TabelaPedidos from 'src/components/Pedidos/TabelaPedidos/TabelaPedidos.vue'
import ModalPedido from 'src/components/Pedidos/ModalPedido/ModalPedido.vue'

import { useModalStore } from 'src/stores/modal/useModal.store'
import { usePedidosStore } from 'src/stores/pedidos/pedidos.store'

const { openPedidoViewModal } = useModalStore()
const { position, modalPedidoViewIsOpen } = storeToRefs(useModalStore())

const { getPedidos } = usePedidosStore()
const { isLoading, pedidos } = storeToRefs(usePedidosStore())
const idAtivo = ref(null)

getPedidos()
provide('openPedidoViewModal', openPedidoViewModal)

onMounted(async () => {
  await getPedidos()
  console.log('ORDERRR', pedidos)
})

const handleOpenModal = (id) => {
  console.log('HANDLE MODAL', id)
  idAtivo.value = id
  openPedidoViewModal()
}
</script>

<style lang="sass">

body
  --top-size-pedidos: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.pedidos-page-container
  margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))
    font-weight: 300 !important
  .subtitulo
    color: rgb(var(--neutral-75))
    font-weight: 300 !important
</style>
