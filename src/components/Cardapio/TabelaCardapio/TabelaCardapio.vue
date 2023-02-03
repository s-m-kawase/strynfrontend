<template>
  <o-table
    :rows="produtosPorCategoria"
    v-if="categoriaSelecionada"
    :columns="columns"
    row-key="name"
    primary
    v-model:pagination="pagination"
    hide-pagination
    :loading="loading"
  >
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="item" :props="props">
          <div class="flex flex-nowrap gap-8 items-center">
            <div class="img-prato flex-shrink-0 w-[5.25rem]">
              <q-img
                :src="
                  props.row.foto
                    ? props.row.foto
                    : 'https://toppng.com/uploads/preview/clipart-free-seaweed-clipart-draw-food-placeholder-11562968708qhzooxrjly.png'
                "
                spinner-color="primary"
                style="height: 64px; max-width: 84px"
              >
                <template v-slot:loading>
                  <div class="text-subtitle1 text-white">Loading...</div>
                </template>
              </q-img>
            </div>
            <div class="text">
              <h3 class="text-paragraph-2">
                {{ props.row.nome }}
              </h3>
              <p class="text-paragraph-3 text-neutral-75 mt-4 two-lines white">
                {{ props.row.descricao }}
              </p>
            </div>
          </div>
        </q-td>

        <q-td key="preco" :props="props">
          <div class="flex items-center flex-nowrap">
            <p class="line-through mr-64">R$ {{ props.row.preco }}</p>

            <o-input class="w-full bg-white" size="lg" type="text" name="name">
            </o-input>
          </div>
        </q-td>
        <q-td key="status_venda" :props="props" :auto-width="true">
          <o-button-table
            size="sm"
            toggle-color="primary"
            toggle-text-color="white"
            text-color="neutral-60"
            v-model="props.row.status_venda"
            @update:model-value="
              setStatusVenda(props.row.id, props.row.status_venda)
            "
          >
          </o-button-table>
        </q-td>
        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
            @click="openProdutoEditModal(props.row.id)"
          >
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </o-table>

  <q-inner-loading
    v-else
    :showing="isLoading"
    label="Carregando"
    label-class="text-teal"
    color="#3377FF"
  />
</template>

<script setup>
import { ref, onMounted, defineEmits, inject, computed } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'

const { changeStatus } = useCardapioStore()

const openProdutoEditModal = inject('openProdutoEditModal')

const $q = useQuasar()
const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])

const { produtosPorCategoria, isLoading, categoriaSelecionada } = storeToRefs(
  useCardapioStore()
)

const { getItemProduto } = useCardapioStore()
const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 3,
  // rowsNumber: xx if getting data from a server
})

const pagesNumber = computed(() =>
  Math.ceil(produtosPorCategoria.length / pagination.value.rowsPerPage)
)
const columns = [
  {
    style: ['width: 50%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'item',
    required: true,
    label: 'Item',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },

  {
    style: ['width: 25%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'preco',
    label: 'Preço',
    field: 'preco',
    align: 'left',
    sortable: true,
  },
  {
    style: ['width: 25%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'status_venda',
    label: 'Status de venda',
    field: 'status_venda',
    align: 'left',
  },
  {
    style: ['width: 10%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'acoes',
    label: 'Ações',
    field: 'acoes',
    align: 'center',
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

function setStatusVenda(id, valor) {
  console.log(id.valor)
  changeStatus(id, valor)
}
</script>

<style lang="sass">
tr:nth-child(odd)
  background-color: rgba(var(--neutral-10), 1)



.img-prato
  position: relative
  transition: .3s ease
  &::after
    content: ""
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))
    position: absolute
    top: 0
    left: 0
    right: 0
    bottom: 0
    width: 100%
    height: 100%



.q-img__image
  border-radius: 6px

.q-table__bottom--nodata
  max-height: 4rem
</style>
