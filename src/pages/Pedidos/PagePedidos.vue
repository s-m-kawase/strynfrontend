<template>
  <div class="pedidos-page-container pt-48">
    <div class="main-container">
      <div
        class="border border-neutral-30 rounded-md overflow-hidden"
        v-if="!loading.inicial"
      >
        <the-header-pedidos
          @exportar="exportTable"
          @buscar-pedidos="handleClickBuscarPedidos"
          @limpar-filtros="handleClickLimparFiltroPedidos"
        />
        <div class="bg-white border-t border-neutral-30 py-28 pb-24 px-24">
          <TabelaPedidos
            :rows="pedidos"
            :columns="columns"
            :count="count_pedidos"
            :restaurante="restaurante.id"
            @modalPedido="(id) => handleOpenModal(id)"
          />
        </div>
      </div>
      <LottieCozinha v-else />
    </div>
  </div>
  <ModalPedido
    ref="modal"
    :position="position"
    v-model="modalPedidoViewIsOpen"
    :id="idAtivo"
    :restaurante="restaurante.id"
  />
  <!-- <router-link to="/"></router-link> -->
</template>

<script setup>
import { ref, onMounted, watch, provide, inject } from 'vue'
import { storeToRefs } from 'pinia'
import TheHeaderPedidos from 'src/components/Pedidos/HeaderPedidos/TheHeaderPedidos.vue'
import TabelaPedidos from 'src/components/Pedidos/TabelaPedidos/TabelaPedidos.vue'
import ModalPedido from 'src/components/ModaisVisaoAdm/ModalPedido.vue'
import OTableServerSideBase from 'src/components/Table/OtableServerSideBase.vue'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { usePedidosStore } from 'src/stores/pedidos/pedidos.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { useQuasar, exportFile } from 'quasar'
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'
import Emitter from 'boot/emitter'

const { openPedidoViewModal } = useModalStore()
const { position, modalPedidoViewIsOpen } = storeToRefs(useModalStore())

const { getPedidos, clearFilterPedidos, setfilters } = usePedidosStore()
const { loading, pedidos, count_pedidos } = storeToRefs(usePedidosStore())

const { restaurante } = storeToRefs(useRestauranteStore())

const { getRestaurante } = useRestauranteStore()

const idAtivo = ref(null)

const $q = useQuasar()
const handleOpenModal = (id) => {
  idAtivo.value = id
  openPedidoViewModal()
}

const columns = [
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'pedido',
    required: true,
    label: 'Pedido',
    align: 'left',
    field: 'id',
    format: (val) => `${val}`,
    sortable: true,
  },

  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'status',
    label: 'Status',
    align: 'left',
    sortable: true,
    field: 'status_pedido',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'porcentagem',
    label: 'Incentivo promocional',
    field: 'porcentagem',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'valor_itens',
    label: 'Valor dos itens',
    field: 'subtotal',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'total_pedido',
    label: 'Total de pedido',
    field: 'total',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'acoes',
    label: 'Ações',
    field: 'acoes',
    align: 'center',
  },
]

const handleClickBuscarPedidos = async () => {
  // getPedidos(restaurante.value.id)
  setfilters()
  Emitter.emit('update:table')
}

const handleClickLimparFiltroPedidos = async () => {
  clearFilterPedidos()
  Emitter.emit('update:table')
}

function wrapCsvValue(val, formatFn, row) {
  let formatted = formatFn !== void 0 ? formatFn(val, row) : val
  formatted =
    formatted === void 0 || formatted === null ? '' : String(formatted)
  formatted = formatted.split('"').join('""')
  return `"${formatted}"`
}
const exportTable = () => {
  const content = [columns.map((col) => wrapCsvValue(col.label))]
    .concat(
      pedidos.value.map((row) => {
        return columns
          .map((col) => {
            if (col.field === 'acoes') return ''
            const val = row[col.field]
            return wrapCsvValue(val, col.format, row)
          })
          .join(',')
      })
    )
    .join('\r\n')

  const status = exportFile('table-export.csv', content, 'text/csv')

  if (status !== true) {
    $q.notify({
      message: 'Browser denied file download...',
      color: 'negative',
      icon: 'warning',
    })
  }
}

provide('openPedidoViewModal', openPedidoViewModal)

onMounted(async () => {
  loading.value.inicial = true
  await getRestaurante()
 // await getPedidos(restaurante.value.id)
  loading.value.inicial = false
})
</script>

<style lang="sass" scoped>

body
  --top-size-pedidos: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.pedidos-page-container
  // margin-left: var(--Nv0-sidebar-width)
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
