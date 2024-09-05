<template>
  <div class="flex">
    <div
      class="periodo flex items-center mb-18"
      v-if="dataInicial && dataFinal"
    >
      <div class="periodo-item">
        <p class="block font-light text-neutral-80 text-sm">De</p>
        <p class="text-neutral-100 text-sm font-normal tracking-tight mt-4">
          {{ dataInicial }}
        </p>
      </div>
      <q-icon
        name="svguse:/icons.svg#icon-arrow"
        size=".875rem"
        class="mx-24"
      ></q-icon>
      <div class="periodo-item">
        <p class="block font-light text-neutral-80 text-sm">Até</p>
        <p class="text-neutral-100 text-sm font-normal tracking-tight mt-4">
          {{ dataFinal }}
        </p>
      </div>
    </div>
  </div>
  <OtableServerSideBase
  @update:table-updated="(v) => setPedidos(v)"
    ref="tableRef"
    :columns="columns"
    api-url="pedidos"
    :filters="`data_final=${dataFinal}&data_inicial=${dataInicial}&restaurante=${props.restaurante}&search=${pedidosFilter.search}&status_pedido=${statusPedido}`"
    :show-print-button="false"
    :show-download-button="false"
    :header="false"
  
  >
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="pedido" :props="props">
          <div class="flex flex-col">
            <p
              class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.id }}
            </p>
          </div>
        </q-td>
        <q-td key="status" :props="props">
          <div class="flex items-center flex-nowrap">
            <o-badge
              size="lg"
              square
              class="!p-8 text-14"
              :class="colorClass(props.row.status_pedido)"
            >
              <template v-slot:content>
                <p>{{ props.row.status_pedido }}</p>
              </template>
            </o-badge>
          </div>
        </q-td>
        <q-td key="porcentagem" :props="props">
          <div class="flex items-center flex-nowrap">
            <p class="mr-64">
              {{
                props.row.cupom_read
                  ? props.row.cupom_read.valor_fixo
                    ? `R$ ${props.row.cupom_read.porcentagem}`
                    : `${props.row.cupom_read.porcentagem}%`
                  : 'R$ 0.00'
              }}
            </p>
          </div>
        </q-td>
        <q-td key="valor_itens" :props="props">
          <div class="flex items-center flex-nowrap">
            <p class="mr-64">R$ {{ props.row.subtotal.toFixed(2) }}</p>
          </div>
        </q-td>
        <q-td key="total_pedido" :props="props">
          <div class="flex items-center flex-nowrap">
            <p v-if="props.row.total.toFixed(2)" class="mr-64">
              R$ {{ props.row.total.toFixed(2) }}
            </p>
            <p v-else class="mr-64">R$ 0.00</p>
          </div>
        </q-td>

        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
            @click="$emit('modalPedido', props.row.id)"
          >
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </OtableServerSideBase>
  <!-- <div class="mt-16 flex justify-end">
    <o-pagination
      v-model="pagination.page"
      :max="pagesNumber"
      direction-links
      gutter="6px"
    />
  </div> -->
</template>

<script setup>
import { ref, inject, computed, watch, provide } from 'vue'
import { useQuasar, exportFile } from 'quasar'
import { storeToRefs } from 'pinia'
import { usePedidosStore } from 'src/stores/pedidos/pedidos.store'
import OButton from 'src/components/Button/OButton.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OTable from 'src/components/Table/OTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'
import OtableServerSideBase from 'components/Table/OtableServerSideBase.vue'
import Emitter from 'boot/emitter'

const { dataInicial, dataFinal, isLoading, statusPedido, pedidosFilter } = storeToRefs(usePedidosStore())
const {setPedidos} = usePedidosStore()
const props = defineProps({
  rows: [],
  columns: [],
  count: Number,
  restaurante: Number,
})

const pedidos = ref(props.rows)

watch(
  () => props.rows,
  () => {
    pedidos.value = props.rows
  }
)

watch(
  () => props.columns,
  () => {
    pedidos.value = props.columns
  }
)
const tableRef = ref(null)
console.log(tableRef)

const $q = useQuasar()
// const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])
const openPedidoViewModal = inject('openPedidoViewModal')

const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 10,
})

const pagesNumber = computed(() => {
  console.log(props.rows.length)
  return Math.ceil(props.count / pagination.value.rowsPerPage)
})

function colorClass(status) {
  if (status === 'Aguardando Preparo') {
    return 'tr-status-aguardando-preparo'
  } else if (status === 'Em preparo') {
    return 'tr-status-em-preparo'
  } else if (status === 'Aguardando Pagamento Mesa') {
    return 'tr-aguardando-pagamento-mesa'
  } else if (status === 'Concluído' || status === 'Pago') {
    return 'tr-status-concluido'
  } else if (status === 'Cancelado' || status === 'Estornado') {
    return 'tr-status-cancelado'
  } else if (status === 'Sacola') {
    return 'tr-status-sacola'
  } else {
    return ''
  }
}

</script>

<style lang="sass">
tr
  background-color: #fff !important
.q-table__card
  border: 1px solid rgba(var(--neutral-30), 1)

.q-table__bottom
  border: 1px solid transparent

.q-table__bottom--nodata
  max-height: 4rem


.tr-status-aguardando-preparo
  background-color: rgba(var(--cor-status-aguardando-preparo), .1)
  color: rgba(var(--cor-status-aguardando-preparo), 1)

.tr-status-em-preparo
  background-color: rgba(var(--cor-status-em-preparo), .1)
  color: rgba(var(--cor-status-em-preparo), 1)

.tr-aguardando-pagamento-mesa
  background-color: rgba(var(--cor-aguardando-pagamento-mesa), .1)
  color: rgba(var(--cor-aguardando-pagamento-mesa), 1)

.tr-status-concluido
  background-color: rgba(var(--cor-status-concluido), .1)
  color: rgba(var(--cor-status-concluido), 1)

.tr-status-cancelado
  background-color: rgba(var(--cor-status-cancelado), .1)
  color: rgba(var(--cor-status-cancelado), 1)

.tr-status-sacola
 background-color: rgba(230,230,230, 1)
</style>
