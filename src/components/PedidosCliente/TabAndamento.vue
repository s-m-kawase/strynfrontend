<template>
  <div class="p-20">
    <q-tabs
      v-model="tab"
      class="text-teal"
      indicator-color="transparent"
      active-color="primary"
      active-class="active-tab"
    >
      <q-tab
        v-for="(pedido, index) in pedidosEmAndamento"
        :key="pedido.id"
        class="tab-personalizada text-paragraph-2"
        :name="`pedido-${index + 1}`"
        :label="`Pedido ${index + 1}`"
        @click="handleClickTabPedido(pedido.id)"
      />
    </q-tabs>

    <template v-if="singlePedidoCliente.length">
      <div class="time mt-12">
        <div class="time-header">
          <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
          <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
        </div>
        <div class="time-content">
          <p
            class="text-neutral-80 text-paragraph-1 mt-4 inline-flex items-center"
          >
            14:00 -14:15
            <span class="text-paragraph-4 block text-neutral-60 mx-4"
              >&#9632;</span
            >15min
          </p>
          <q-linear-progress
            :value="progress"
            color="progress-bar"
            class="rounded-md mt-12"
          />
          <OButton
            size="md"
            secondary
            type="button"
            class="w-full mt-12"
            to="/cliente"
          >
            <span class="text-paragraph-3 !font-normal">
              Ver cardápio completo
            </span>
          </OButton>
        </div>
      </div>

      <div class="card-mesa mt-12">
        <div class="flex items-center justify-between">
          <div class="col-1">
            <p class="text-neutral-75 text-paragraph-4">Você está na mesa</p>
            <p
              class="text-neutral-80 text-paragraph-1 inline-flex items-center"
            >
              {{ singlePedidoCliente.numero_mesa }}
            </p>
          </div>
          <div class="col-2">
            <OButton tertiary size="md">
              <span class="text-paragraph-3 !font-normal"> Trocar </span>
            </OButton>
          </div>
        </div>
      </div>

      <CardDetalhesPedido
        class="mt-12"
        :item_pedidos="singlePedidoCliente.itens_read"
        :num_pedido="singlePedidoCliente.id"
      />
      <CardResumoValores
        class="mt-6"
        :subtotal="singlePedidoCliente.subtotal"
        :total_taxa_servico_no_pedido="
          singlePedidoCliente.total_taxa_servico_no_pedido
        "
        :total="singlePedidoCliente.total"
      />
      <CardPagamento
        class="mt-6"
        :forma_pagamento="singlePedidoCliente.pagamentos_read[0]?.pagamento"
        v-if="singlePedidoCliente.pagamentos_read?.length"
      />
      <div class="btn-container mt-12 flex justify-center">
        <OButton size="md" tertiary type="button">
          <span class="text-paragraph-3 !font-normal text-alert-error">
            Cancelar Pedido
          </span>
        </OButton>
      </div>
    </template>
    <OLoading v-else-if="isLoading" />
    <NaoEncontrado
      v-else-if="!singlePedidoCliente.length && !isLoading"
      :icon="'icon-bag-shopping-cross-delete'"
      text="Não há pedidos em andamento!"
    />
  </div>
</template>

<script setup>
import { ref, inject, onMounted, computed } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from './CardDetalhesPedido.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import OLoading from 'components/OLoading/OLoading.vue'
import NaoEncontrado from 'components/NaoEncontrado/NaoEncontrado.vue'
import { debounce } from 'quasar'

// const  {modalSelecaoMesa } = inject('modalSelecaoMesa')

const tab = ref('pedido-1')

const {
  isLoading,
  getPedidosCliente,
  pedidosCliente,
  getSinglePedidoCliente,
  singlePedidoCliente,
} = inject('pedidosCliente')

const progress = ref(0.5)

// function handleClickModalMesa() {
//   modalSelecaoMesa.open()
// }

async function handleClickTabPedido(idPedido) {
  await getSinglePedidoCliente(idPedido)
}

const pedidosEmAndamento = computed(() => {
  const statusIgnorados = ['Sacola', 'Concluído', 'Cancelado']
  const pedidosFiltrados = pedidosCliente.value.filter(
    (pedido) => !statusIgnorados.includes(pedido.status_pedido)
  )
  return pedidosFiltrados
})

onMounted(async () => {
  await getPedidosCliente()
  await getSinglePedidoCliente(pedidosEmAndamento.value[0].id)
})
</script>

<style lang="sass" scoped>
.time
  display: flex
  flex-direction: column
  padding: .75rem
  background: #fff
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  &-header
    display: flex
    justify-content: space-between
    align-items: center

.card-mesa
  background-color: rgba(var(--white), 1)
  padding: .75rem
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem


.tab-personalizada
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  background-color: rgba(var(--white), 1)
  color: rgba(var(--neutral-100), 1)
  height: 2rem
  min-height: auto !important
  & + .tab-personalizada
    margin-left: .5rem


.active-tab
  color: rgba(var(--primary), 1)
  border-color: rgba(var(--primary-100), 1)
</style>
