<template>
  <o-table :rows="rows" :columns="columns" row-key="name" primary>
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="name" :props="props">
          <div class="flex gap-8 items-center">
            <div class="img-prato">
              <img src="src/assets/img/strogoff-bonzao.jpg" alt="" />
            </div>
            <div class="text">
              <h1 class="text-paragraph-2 text-neutral-100">
                Estrogonoff de frango com arroz e batata a dorê!
              </h1>
              <p class="text-paragraph-3 text-neutral-75 mt-4">
                Estrogonoff de peito de frango com arroz branco e batata a dorê!
              </p>
            </div>
          </div>
        </q-td>

        <q-td key="preco" :props="props">
          <div class="flex items-center flex-nowrap">
            <p class="line-through text-paragraph-3 text-neutral-100 mr-64">
              {{ props.row.preco }}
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
          <o-button size="lg" primary>Adicionar ao carrinho</o-button>
        </q-td>
        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32"
          >
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </o-table>
</template>

<script setup>
import { ref } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OInput from 'src/components/Input/OInput.vue'

const $q = useQuasar()
const visibleColumns = ref(['item', 'status_venda', 'preco', 'acoes'])
const filter = ref('')
const columns = [
  {
    style: ['width: auto', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'name',
    required: true,
    label: 'Item',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },

  {
    style: ['width: auto', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'preco',
    label: 'Preço',
    field: 'preco',
    align: 'left',
  },
  {
    style: ['width: auto', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'status_venda',
    label: 'Status de venda',
    field: 'status_venda',
    align: 'left',
  },
  {
    style: ['width: auto', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'acoes',
    label: 'Ações',
    field: 'acoes',
    align: 'left',
  },
]

const rows = [
  {
    name: 'Frozen Yogurt',
    acoes: '',
    preco: (4.0).toFixed(2),
  },
]
function wrapCsvValue(val, formatFn, row) {
  let formatted = formatFn !== void 0 ? formatFn(val, row) : val

  formatted =
    formatted === void 0 || formatted === null ? '' : String(formatted)

  formatted = formatted.split('"').join('""')
  /**
   * Excel accepts \n and \r in strings, but some other CSV parsers do not
   * Uncomment the next two lines to escape new lines
   */
  // .split('\n').join('\\n')
  // .split('\r').join('\\r')

  return `"${formatted}"`
}
const exportTable = () => {
  // naive encoding to csv format
  const content = [columns.map((col) => wrapCsvValue(col.label))]
    .concat(
      rows.map((row) =>
        columns
          .map((col) =>
            wrapCsvValue(
              typeof col.field === 'function'
                ? col.field(row)
                : row[col.field === void 0 ? col.name : col.field],
              col.format,
              row
            )
          )
          .join(',')
      )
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
const code = `

//A table usa as mesma props que o Qtable, apenas usar o wrapper OTable
// todos as variaçoes metodos e propriedades vc encontra na documentaçao
// https://quasar.dev/vue-components/table
`
</script>

<style lang="sass">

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
  & > img
      border-radius: 6px
      width: 5.25rem
      height: 4rem
</style>
