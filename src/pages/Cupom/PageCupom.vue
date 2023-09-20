<template>
  <div class="cupom-container pt-48">
    <div class="main-container">
      <div class="border border-neutral-30 rounded-md overflow-hidden bg-white">
        <div class="border-b border-neutral-30">
          <the-header-cupom @click:open="handleClickOpenModal" />
        </div>

        <div class="p-24">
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
                    icon="sym_r_edit"
                    class="shadow-sm !p-0 w-32 h-32 !text-24 mr-8"
                    @click="$emit('editar', props.row.id)"
                  >
                  </o-button>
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
          </o-table>
          <div class="mt-16 flex justify-end">
            <o-pagination
              v-model="pagination.page"
              :max="pagesNumber"
              direction-links
              gutter="6px"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <ModalCupomCreate
    ref="modal"
    :position="position"
    v-model="modalCupomCreateIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch, provide, computed } from 'vue'
import { storeToRefs } from 'pinia'
import TheHeaderCupom from 'src/components/Cupom/TheHeaderCupom.vue'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import OButton from 'src/components/Button/OButton.vue'
import {useCupomStore} from 'stores/cupom.store.js'
import OSelect from 'src/components/Select/OSelect.vue'
import OTable from 'src/components/Table/OTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'
import ModalCupomCreate from 'src/components/ModaisVisaoAdm/ModalCupomCreate.vue'

const { openCupomCreateModal } = useModalStore()
const {inputsCupom} = storeToRefs(useCupomStore())

const { position, modalCupomCreateIsOpen } = storeToRefs(useModalStore())
const { restaurante } = storeToRefs(useRestauranteStore())

provide('openCupomCreateModal', openCupomCreateModal)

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
    align: 'center',
    label: 'Ações',
    field: 'acoes',
  },
]

const rows = [
  {
    nome_cupom: 'NOVADATA123',
    descontos_opcoes: '10%',
    validade: '10/10/2021',
  },
]

const handleClickOpenModal = () => {
  openCupomCreateModal()
}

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
</script>

<style lang="sass" scoped>

body
  --top-size-cupom: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.cupom-page-container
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
