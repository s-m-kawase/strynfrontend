<template>
  <o-table :rows="rows" :columns="columns" row-key="name" primary>
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="pedido" :props="props">
          <div class="flex flex-col">
            <p
              class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.pedido.numero }}
            </p>
            <p
              class="text-paragraph-3 leading-[-0.02em] !font-light text-neutral-75 mr-64"
            >
              {{ props.row.pedido.horario }}
            </p>
          </div>
        </q-td>
        <q-td key="pagamento" :props="props">
          <div class="flex items-center flex-nowrap">
            <p
              class="text-paragraph-2 !font-light leading-[-0.02em] text-neutral-100 mr-64"
            >
              Crédito
            </p>
          </div>
        </q-td>
        <q-td key="status" :props="props">
          <div class="flex items-center flex-nowrap">
            <o-badge
              size="lg"
              square
              class="!p-8 text-14"
              :class="
                props.row.status == 'Concluido' ? 'concluido' : 'cancelado'
              "
            >
              <template v-slot:content> {{ props.row.status }}</template>
            </o-badge>
          </div>
        </q-td>
        <q-td key="incentivo_promocional" :props="props">
          <div class="flex items-center flex-nowrap">
            <p
              class="text-paragraph-2 !font-light leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.incentivo_promocional }}
            </p>
          </div>
        </q-td>
        <q-td key="valor_itens" :props="props">
          <div class="flex items-center flex-nowrap">
            <p
              class="text-paragraph-2 !font-light leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.incentivo_promocional }}
            </p>
          </div>
        </q-td>
        <q-td key="total_pedido" :props="props">
          <div class="flex items-center flex-nowrap">
            <p
              class="text-paragraph-2 !font-light leading-[-0.02em] text-neutral-100 mr-64"
            >
              R$ {{ props.row.total_pedido }}
            </p>
          </div>
        </q-td>

        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
          >
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </o-table>

  <!-- <q-inner-loading
    v-else
    :showing="isLoading"
    label="Carregando"
    label-class="text-teal"
    color="#3377FF"
  /> -->
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'

const $q = useQuasar()
const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])

const { pratosPorCategoria, isLoading, categoriaSelecionada } = storeToRefs(
  useCardapioStore()
)

defineProps({
  pratos_por_categoria: Array,
})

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

  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'pagamento',
    label: 'Pagamento',
    field: 'pagamento',
    align: 'left',
    sortable: true,
  },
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

const rows = [
  {
    pedido: {
      numero: '103',
      horario: '16:21',
    },
    pagamento: 'Crédito',
    status: 'Concluido',
    incentivo_promocional: '-R$ 4,99 pagos pela loja',
    valor_itens: 10,
    total_pedido: 10.9,
  },
  {
    pedido: {
      numero: '103',
      horario: '16:21',
    },
    pagamento: 'Crédito',
    status: 'Cancelado',
    incentivo_promocional: '-R$ 4,99 pagos pela loja',
    valor_itens: 10,
    total_pedido: 10.9,
  },
]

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
  background-color: #fff
.q-table__card
  border: 1px solid rgba(var(--neutral-30), 1)

.q-table__bottom
  border: 1px solid transparent

.q-table__bottom--nodata
  max-height: 4rem

.cancelado
  background: rgba(var(--alert-red), 1)
  color: rgba(var(--alert-red), 1)

.concluido
  background: rgba(var(--alert-success), 1)
  color: #fff
</style>
