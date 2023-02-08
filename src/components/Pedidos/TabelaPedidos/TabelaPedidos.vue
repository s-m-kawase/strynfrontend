<template>
  <div class="flex mb-18">
    <div class="periodo flex items-center">
      <div class="periodo-item">
        <p class="block font-light text-neutral-80 text-sm">De</p>
        <p class="text-neutral-100 text-sm font-normal tracking-tight mt-4">
          01 de Outubro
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
          31 de Outubro
        </p>
      </div>
    </div>
  </div>
  <o-table
    :rows="pedidos"
    :columns="columns"
    row-key="name"
    primary
    v-model:pagination="pagination"
    hide-pagination
    :loading="loading"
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
            <!-- <p
              class="text-paragraph-3 leading-[-0.02em] !font-light text-neutral-75 mr-64"
            >
              {{ props.row.pedido.horario }}
            </p> -->
          </div>
        </q-td>
        <!-- <q-td key="pagamento" :props="props">
          <div class="flex items-center flex-nowrap">
            <div
              class="flex border border-beige-100 p-8 rounded-md mr-10 bg-white"
            >
              <svg
                width="30"
                height="19"
                viewBox="0 0 30 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14.9053 16.4396C13.3266 17.7704 11.2787 18.5737 9.04092 18.5737C4.04776 18.5737 0 14.5741 0 9.64036C0 4.70662 4.04776 0.707031 9.04092 0.707031C11.2787 0.707031 13.3266 1.51036 14.9053 2.84109C16.484 1.51036 18.5319 0.707031 20.7697 0.707031C25.7628 0.707031 29.8106 4.70662 29.8106 9.64036C29.8106 14.5741 25.7628 18.5737 20.7697 18.5737C18.5319 18.5737 16.484 17.7704 14.9053 16.4396Z"
                  fill="#ED0006"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14.9053 16.4396C16.8492 14.8011 18.0818 12.363 18.0818 9.64036C18.0818 6.91776 16.8492 4.47962 14.9053 2.84108C16.484 1.51036 18.5319 0.707031 20.7697 0.707031C25.7628 0.707031 29.8106 4.70662 29.8106 9.64036C29.8106 14.5741 25.7628 18.5737 20.7697 18.5737C18.5319 18.5737 16.484 17.7704 14.9053 16.4396Z"
                  fill="#F9A000"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14.9053 16.4403C16.8492 14.8018 18.0818 12.3636 18.0818 9.64105C18.0818 6.91846 16.8492 4.48033 14.9053 2.8418C12.9614 4.48033 11.7288 6.91846 11.7288 9.64105C11.7288 12.3636 12.9614 14.8018 14.9053 16.4403Z"
                  fill="#FF5E00"
                />
              </svg>
            </div>
            <p class="mr-64">Crédito</p>
          </div>
        </q-td> -->
        <q-td key="status" :props="props">
          <div class="flex items-center flex-nowrap">
            <o-badge
              size="lg"
              square
              class="!p-8 text-14"
              :class="props.row.status_pedido"
            >
              <template v-slot:content> {{ props.row.status_pedido }}</template>
            </o-badge>
          </div>
        </q-td>
        <q-td key="incentivo_promocional" :props="props">
          <div class="flex items-center flex-nowrap">
            <p class="mr-64">
              {{ props.row.desconto }}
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
            <p class="mr-64">R$ {{ props.row.total.toFixed(2) }}</p>
          </div>
        </q-td>

        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
            @click="openPedidoViewModal"
          >
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </o-table>
  <div class="mt-16 flex justify-end">
    <o-pagination
      v-model="pagination.page"
      :max="pagesNumber"
      direction-links
      gutter="6px"
    />
  </div>
</template>

<script setup>
import { ref, inject, computed, defineProps, watch } from 'vue'
import { useQuasar } from 'quasar'
import OButton from 'src/components/Button/OButton.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OTable from 'src/components/Table/OTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'

const props = defineProps({
  rows: [],
})

const pedidos = ref(props.rows)

watch(
  () => props.rows,
  () => {
    console.log('PROPS', props.rows)
    pedidos.value = props.rows
  }
)

const $q = useQuasar()
// const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])
const openPedidoViewModal = inject('openPedidoViewModal')

const columns = [
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'pedido',
    required: true,
    label: 'Pedido',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },

  // {
  //   style: ['paddingTop: 8px', 'paddingBottom: 8px'],
  //   name: 'pagamento',
  //   label: 'Pagamento',
  //   field: 'pagamento',
  //   align: 'left',
  //   sortable: true,
  // },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'status',
    label: 'Status',
    field: 'status',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'incentivo_promocional',
    label: 'Incentivo promocional',
    field: 'incentivo_promocional',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'valor_itens',
    label: 'Valor dos itens',
    field: 'valor_itens',
    align: 'left',
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'total_pedido',
    label: 'Total de pedido',
    field: 'total_pedido',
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

// const rows = [
//   {
//     pedido: {
//       numero: '103',
//       horario: '16:21',
//     },
//     pagamento: 'Crédito',
//     status: 'Concluido',
//     incentivo_promocional: '-R$ 4,99 pagos pela loja',
//     valor_itens: 10,
//     total_pedido: 10.9,
//   },
//   {
//     pedido: {
//       numero: '103',
//       horario: '16:21',
//     },
//     pagamento: 'Crédito',
//     status: 'Cancelado',
//     incentivo_promocional: '-R$ 4,99 pagos pela loja',
//     valor_itens: 25.0,
//     total_pedido: 10.9,
//   },
//   {
//     pedido: {
//       numero: '103',
//       horario: '16:21',
//     },
//     pagamento: 'Crédito',
//     status: 'Cancelado',
//     incentivo_promocional: '-R$ 4,99 pagos pela loja',
//     valor_itens: 25.0,
//     total_pedido: 10.9,
//   },
//   {
//     pedido: {
//       numero: '103',
//       horario: '16:21',
//     },
//     pagamento: 'Crédito',
//     status: 'Cancelado',
//     incentivo_promocional: '-R$ 4,99 pagos pela loja',
//     valor_itens: 25.0,
//     total_pedido: 10.9,
//   },
// ]

const loading = ref(false)

const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 3,
  // rowsNumber: xx if getting data from a server
})

const pagesNumber = computed(() =>
  Math.ceil(props.rows.length / pagination.value.rowsPerPage)
)

// function wrapCsvValue(val, formatFn, row) {
//   let formatted = formatFn !== void 0 ? formatFn(val, row) : val

//   formatted =
//     formatted === void 0 || formatted === null ? '' : String(formatted)

//   formatted = formatted.split('"').join('""')
//   /**
//    * Excel accepts \n and \r in strings, but some other CSV parsers do not
//    * Uncomment the next two lines to escape new lines
//    */
//   // .split('\n').join('\\n')
//   // .split('\r').join('\\r')

//   return `"${formatted}"`
// }
// const exportTable = () => {
//   // naive encoding to csv format
//   const content = [columns.map((col) => wrapCsvValue(col.label))]
//     .concat(
//       rows.value.map((row) =>
//         columns
//           .map((col) =>
//             wrapCsvValue(
//               typeof col.field === 'function'
//                 ? col.field(row)
//                 : row[col.field === void 0 ? col.name : col.field],
//               col.format,
//               row
//             )
//           )
//           .join(',')
//       )
//     )
//     .join('\r\n')

//   const status = exportFile('table-export.csv', content, 'text/csv')

//   if (status !== true) {
//     $q.notify({
//       message: 'Browser denied file download...',
//       color: 'negative',
//       icon: 'warning',
//     })
//   }
// }

// function setStatusVenda(id) {
//   console.log(id)
//   if (status === 'ativar') {
//     console.log('ativo')
//   } else {
//     console.log('inativo')
//   }
// }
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

.Cancelado
  border-color: rgba(var(--alert-error), 1)
  background: transparent
  color: rgba(var(--alert-error), 1)

.Concluido
  background: rgba(var(--alert-success), 1)
  color: #fff

.periodo-item
  span
</style>
