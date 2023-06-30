<template>
  <o-table :rows="dadosTabela" :columns="columns" row-key="name" primary>
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="periodo" :props="props">
          <p class="mr-64">{{ props.row.periodo }}</p>
        </q-td>
        <q-td key="recebidos_pela_operadora" :props="props">
          <p class="mr-64">R$ {{ props.row.recebidos_pela_operadora }}</p>
        </q-td>
        <!--<q-td key="taxas" :props="props">
          <p class="mr-64">R$ {{ props.row.taxas }}</p>
        </q-td> -->
        <q-td key="incentivo" :props="props">
          <p class="mr-64">R$ {{ props.row.incentivo }}</p>
        </q-td>
        <q-td key="total_repasse" :props="props">
          <p class="text-alert-green text-paragraph-2">
            R$ {{ props.row.total_repasse }}
          </p>
          <p class="text-alert-green text-paragraph-3">
            Pago em {{ props.row.periodo }}
          </p>
        </q-td>

        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
            @click="handleClickOpenFinancaViewModal(props.row.data_criacao)"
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
import { ref, onMounted, inject, provide } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { useFinanceiroStore } from 'src/stores/financeiro/financeiro.store.js'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'

const $q = useQuasar()



const { getTabelaFinanceiroPorDia } = useFinanceiroStore()
const { dadosTabelaPorDia, dadosTabela } = storeToRefs(useFinanceiroStore()) 

const openFinancaViewModal = inject('openFinancaViewModal')



const columns = [
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'periodo',
    required: true,
    label: 'Período',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },

  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'recebidos_pela_operadora',
    label: 'Recebidos pela operadora',
    field: 'recebidos_pela_operadora',
    align: 'left',
    sortable: true,
  },
  // {
  //   style: ['paddingTop: 8px', 'paddingBottom: 8px'],
  //   name: 'taxas',
  //   label: 'Taxas',
  //   field: 'taxas',
  //   align: 'left',
  //   sortable: true,
  // },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'incentivo',
    label: 'Incentivos da loja',
    field: 'incentivo',
    align: 'left',
    sortable: true,
  },
  {
    style: ['paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'total_repasse',
    label: 'Total do repasse',
    field: 'total_repasse',
    align: 'left',
    sortable: true,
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
    periodo: '10/10 - 12/10',
    recebidos_operadora: 801.0,
    taxas: 151.0,
    incentivos_loja: 88.0,
    total_repasse: {
      valor: 1002.0,
      data: '10/10',
    },
  },
  {
    periodo: '09/10 - 10/10',
    recebidos_operadora: 720.0,
    taxas: 137.0,
    incentivos_loja: 74.0,
    total_repasse: {
      valor: 908.0,
      data: '09/10',
    },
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

async function handleClickOpenFinancaViewModal(data_criacao) {
  await getTabelaFinanceiroPorDia(data_criacao)
  if(dadosTabelaPorDia.value.length > 0){
    await openFinancaViewModal()
    
  }else{
    $q.notify({
      message: 'Não há dados para essa data',
      color: 'negative',
      icon: 'warning',
    })
  }


}

onMounted(() => {
  // setStatusVenda()
})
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
</style>
