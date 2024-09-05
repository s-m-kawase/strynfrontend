<template>
  <!-- v-show="!loading && rows.length" -->
  <OTable
    ref="tableRef"
    v-bind="attrs"
    v-model:pagination="pagination"
    :rows="rows"
    :columns="columns"
    :loading="loading"
    :filter="searchFilter"
    row-key="id"
    binary-state-sort
    class="table-base"
    primary
    @request="onRequest"
  >
    <template v-if="header" #top>
      <OTableHeaderBase
        :filter="searchFilter"
        :show-rows-per-page="showRowsPerPage"
        :rows-per-page="pagination.rowsPerPage"
        @update="updateModels" />
    </template>

    <template v-for="slot in Object.keys(slots)" #[slot]="slotProps">
      <slot :name="slot" v-bind="slotProps"></slot>
    </template>

    <template #bottom="slotProps">
      <OTableFooterBase
        :downloadable="showDownloadButton"
        :print-button="showPrintButton"
        :rows="rows"
        :columns="columns"
        :slot-props="slotProps"
        :position="positionFooter"
        :show-rows-per-page="rowsPerPageOnFooter"
        :pagination="pagination"
        @update="(val) => updatePagination(val)" />
    </template>
  </OTable>

  <!-- <SkeletonTable v-if="loading" class="mt-20 px-16" /> -->
  <span class="hidden">{{ rows?.length }}</span>
</template>

<script setup>
import { onMounted, ref, useAttrs, useSlots, watch } from 'vue'

import { api } from 'boot/axios'

import OTable from './OTable.vue'
import OTableFooterBase from './OTableFooterBase.vue'
import OTableHeaderBase from './OTableHeaderBase.vue'
import Emitter from 'boot/emitter'
// import SkeletonTable from 'components/Skeleton/SkeletonTable.vue'

const { URLS } = api.defaults

const attrs = useAttrs()
const slots = useSlots()

const props = defineProps({
  columns: { type: Array, default: () => [] },
  showRowsPerPage: { type: Boolean, default: true },
  header: { type: Boolean, default: true },
  showDownloadButton: { type: Boolean, default: true },
  showPrintButton: { type: Boolean, default: false },
  positionFooter: { type: String, default: 'right' },
  rowsPerPageOnFooter: { type: Boolean, default: false },
  apiUrl: { type: String, required: true },
  filters: { type: String, default: '' },
  onAfterFetch: { type: Function, default: null },
})

const rows = ref([])
const tableRef = ref()
const searchFilter = ref('')
const loading = ref(true)
const returnToFirstPage = ref(false)
const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 10,
  rowsNumber: 10,
})

function requestServer() {
  console.log(tableRef.value?.componentRef)
  tableRef.value?.componentRef?.requestServerInteraction()
}

function updateTable() {
  returnToFirstPage.value = true
  requestServer()
}

function updateModels(val) {
  searchFilter.value = val.filter
  pagination.value.rowsPerPage = val.rowsPerPage

  requestServer()
}

function updatePagination(val) {
  pagination.value = val
  requestServer()
}

// ===========================================

async function fetchFromServer(startRow, count, search, sortBy, descending) {
  let data = []

  const filters = props.filters?.replace('?x=', '')
  const searchParam = !search || search === 'null' ? '' : `&search=${search}`

  const page = returnToFirstPage.value ? 1 : startRow / count + 1
  const url = `${URLS[props.apiUrl]}?page_size=${count}&page=${page}${searchParam}&${filters}`

  const response = await api.get(url)
  data = response.data?.itens?.slice() || response.data?.results?.slice()

  if (props.onAfterFetch) {
    data = await props.onAfterFetch(
      data,
      response.data?.count || response.data?.total
    )
  }

  returnToFirstPage.value = false
  return { data, rowsNumber: response.data?.total || response.data?.count }
}

async function onRequest(requestProps) {
  const { page, rowsPerPage, sortBy, descending } = requestProps.pagination
  const search = requestProps.filter

  loading.value = true

  // Calcula a linha inicial da tabela
  const startRow = (page - 1) * rowsPerPage

  // Busca dados do servidor
  const fetchCount =
    rowsPerPage === 0 ? pagination.value.rowsNumber : rowsPerPage

  const returnedData = await fetchFromServer(
    startRow,
    fetchCount,
    search,
    sortBy,
    descending
  )

  // limpando dados existentes e adicionando os novos
  // rows.value.splice(0, rows.value.length, ...returnedData.data)
  rows.value = returnedData.data

  // Atualiza o objeto de paginação local
  pagination.value.rowsNumber = returnedData.rowsNumber
  pagination.value.page = page
  pagination.value.rowsPerPage = rowsPerPage
  pagination.value.sortBy = sortBy
  pagination.value.descending = descending

  loading.value = false
  emit('update:table-updated', rows.value)
}

onMounted(() => {
  requestServer()
})

const emit = defineEmits(['update:table-updated'])

Emitter.on('update:table', () => {
  updateTable()
})
defineExpose({ updateTable, tableRows: rows.value })
</script>

<style lang="sass" scoped>


</style>
