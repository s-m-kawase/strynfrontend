<template>
  <o-table :rows="rows" :columns="columns" row-key="name" primary>
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="item" :props="props">
          <div class="flex flex-nowrap gap-8 items-center">
            <div class="img-prato flex-shrink-0">
              <img src="src/assets/img/strogoff-bonzao.jpg" alt="" />
            </div>
            <div class="text">
              <h3 class="text-paragraph-2 text-neutral-100">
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
            <p
              class="line-through text-paragraph-2 !font-light leading-[-0.02em] text-neutral-100 mr-64"
            >
              R$ {{ props.row.preco }}
            </p>

            <o-input
              class="w-full bg-white"
              size="lg"
              v-model="preco"
              type="text"
              name="name"
            >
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
            @update:model-value="setStatusVenda(props.row.id)"
          >
          </o-button-table>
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
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { storeToRefs } from 'pinia'

const { getCardapio, setCardapio, isLoading } = useCardapioStore()

const { itensCardapio, categorias } = storeToRefs(useCardapioStore())

const $q = useQuasar()
const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])

const rows = ref([])

onMounted(async () => {
  await getCardapio()
  rows.value = itensCardapio.value
})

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

const rows2 = [
  {
    item: {
      titulo: 'Estrogonoff de frango com arroz e batata a dorê!',
      descricao:
        'Estrogonoff de peito de frango com arroz branco e batata a dorê!',
    },
    status_venda: 'pausado',
    acoes: 123123123,
    preco: (4.0).toFixed(2),
  },
  {
    item: {
      titulo: 'Fettucine ao molho a bolonesa!',
      descricao:
        'Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual. ',
    },
    status_venda: 'pausado',
    acoes: 1212,
    preco: (55.0).toFixed(2),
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

function setStatusVenda(id) {
  console.log(id)
  if (status === 'ativar') {
    console.log('ativo')
  } else {
    console.log('inativo')
  }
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

  & > img
      border-radius: 6px
</style>
