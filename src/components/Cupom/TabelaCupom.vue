<template>
  <template v-if="rows">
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
          <q-td key="nome" :props="props">
            <div class="flex flex-col">
              <p
                class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
              >
                {{ props.row.nome }}
              </p>
            </div>
          </q-td>
          <q-td key="cod_cupom" :props="props">
            <div class="flex flex-col">
              <p
                class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
              >
                {{ props.row.cod_cupom }}
              </p>
            </div>
          </q-td>
          <q-td key="porcentagem" :props="props">
            <div class="flex flex-col">
              <p
                class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
              >
                {{ Number(props.row.porcentagem).toFixed(2) }} {{ props.row.valor_fixo ? 'R$' : '%' }}
              </p>
            </div>
          </q-td>
          <q-td key="validado_ate" :props="props">
            <div class="flex flex-col">
              <p
                class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
              >

                {{ formatarData(props.row.validado_ate) }}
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
              @click="$emit('click:delete', props.row.id, props.row.nome)"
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
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCupomStore } from 'stores/cupom.store.js'
import { storeToRefs } from 'pinia'
import OTable from 'src/components/Table/OTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'
import OSelect from 'components/Select/OSelect.vue'
import OButton from 'components/Button/OButton.vue'
import {format} from 'date-fns'

const emits = defineEmits(['click:editar', 'click:delete'])
const props = defineProps({
  columns: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
})

const rowsPerPage = ref(10)

const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 10,
  // rowsNumber: xx if getting data from a server
})

const pagesNumber = computed(() =>
  Math.ceil(props.rows?.length / pagination.value.rowsPerPage)
)

const formatarData = (data) => {
  return format(new Date(data), 'dd/MM/yyyy')
}
</script>

<style scoped lang="sass">
.q-table__card
  border: none
  :deep(.q-table__middle)
    border: 1px solid rgba(var(--neutral-30), 1)
</style>
