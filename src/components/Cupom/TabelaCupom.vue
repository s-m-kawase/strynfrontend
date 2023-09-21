<template>
  <o-table
    flat
    :rows="rows"
    :columns="columns"
    row-key="nome_cupom"
    primary
    v-model:pagination="pagination"
    hide-pagination
    :loading="isLoading"
  >
    <template v-slot:top-right>
      <div class="flex gap-8 items-center">
        <slot name="filtro"> </slot>
        <span
          class="text-paragraph-2 md:!text-paragraph-3 text-neutral-70 dark:text-white/70"
        >
          Mostrar
        </span>
        <OSelect
          v-model="rowsPerPage"
          class="w-72 h-40"
          size="md"
          :options="[10, 20, 30, 50]"
          @update:model-value="$emit('update', model)"
        />
        <span
          class="text-paragraph-2 md:!text-paragraph-3 text-neutral-70 dark:text-white/70"
        >
          Linhas por página
        </span>
      </div>
    </template>

    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="nome_cupom" :props="props">
          <div class="flex flex-col">
            <p
              class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.nome_cupom }}
            </p>
          </div>
        </q-td>
        <q-td key="descontos_opcoes" :props="props">
          <div class="flex flex-col">
            <p
              class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.descontos_opcoes }}
            </p>
          </div>
        </q-td>
        <q-td key="validade" :props="props">
          <div class="flex flex-col">
            <p
              class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
            >
              {{ props.row.validade }}
            </p>
          </div>
        </q-td>

        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="svguse:/icons.svg#icon-edit"
            class="shadow-sm !p-0 w-32 h-32 !text-20 mr-8"
            @click="$emit('click:editar', props.row.id)"
          >
          </o-button>
          <o-button
            size="sm"
            secondary
            icon="sym_r_delete"
            class="shadow-sm !p-0 w-32 h-32 !text-24"
            @click="$emit('click:delete', props.row.id, props.row.nome_cupom)"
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
import { ref,computed } from 'vue'
import {useCupomStore} from 'stores/cupom.store.js'
import { storeToRefs } from 'pinia'
import OTable from 'src/components/Table/OTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'
import OSelect from 'components/Select/OSelect.vue'
import OButton from 'components/Button/OButton.vue'


const {inputsCupom} = storeToRefs(useCupomStore())
const rowsPerPage = ref(10)
const columns = [
  {
    name: 'nome_cupom',
    required: true,
    label: 'Nome do Cupom',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'descontos_opcoes',
    align: 'left',
    label: '% Desconto e Opções',
    field: 'descontos_opcoes',
    sortable: true,
  },
  {
    name: 'validade',
    align: 'left',
    label: 'Validade',
    field: 'validade',
    sortable: true,
  },
  {
    name: 'acoes',
    align: 'left',
    label: 'Ações',
    field: 'acoes',
  },
]

const rows = [
  {
    id: 1,
    nome_cupom: 'NOVADATA123',
    descontos_opcoes: '10%',
    validade: '10/10/2021',
  },
]

const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 10,
  // rowsNumber: xx if getting data from a server
})

const pagesNumber = computed(() =>
  Math.ceil(rows.length / pagination.value.rowsPerPage)
)

const emits = defineEmits(['click:editar', 'click:delete'])

</script>

<style scoped lang="sass">
.q-table__card
  border: none
  :deep(.q-table__middle)
    border: 1px solid rgba(var(--neutral-30), 1)

</style>

