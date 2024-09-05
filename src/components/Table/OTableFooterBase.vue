<template>
  <footer
    class="flex items-center justify-between w-full mt-12 table-footer-base md:gap-16 md:flex-col md:items-start md:mt-16">
    <div class="flex gap-8 md:flex-col md:w-full">
      <OButton
        v-if="downloadable"
        icon="svguse:/icons.svg#icon_excel"
        size="sm"
        class="md:w-full dark:bg-white/10 dark:!border-transparent icon-opacity"
        secondary
        @click="() => exportTable(props.columns, props.rows)">
        Baixar tabela
      </OButton>

      <OButton
        v-if="printButton"
        icon="svguse:/icons.svg#icon_print"
        size="sm"
        class="md:w-full dark:bg-white/10 dark:!border-transparent icon-opacity"
        secondary
        @click="() => exportTable(props.columns, props.rows)">
        Imprimir
      </OButton>

      <div v-if="showRowsPerPage" class="flex gap-8 items-center">
        <span
          class="text-paragraph-2 md:!text-paragraph-3 text-neutral-70 dark:text-white/70">
          Mostrar
        </span>
        <OSelect
          v-model="paginationFooter.rowsPerPage"
          class="w-72 p-0"
          size="md"
          input-class="hidden"
          :options="[5, 10, 20, 30, 50]"
          @update:model-value="$emit('update', pagination)" />
        <span
          class="text-paragraph-2 md:!text-paragraph-3 text-neutral-70 dark:text-white/70">
          Linhas por página
        </span>
      </div>
    </div>

    <div class="pagination-wrapper" :position="props.position">
      <OButton
        icon="chevron_left"
        :disable="props.slotProps.isFirstPage"
        class="!text-18 text-neutral-70 rounded-[21px] !min-w-[3rem]"
        secondary
        size="sm"
        @click="goPrev()">
        
      </OButton>

      <q-pagination
        v-model="paginationFooter.page"
        color="primary"
        :max="pagesNumber"
        :max-pages="4"
        :boundary-numbers="false"
        round
        @update:model-value="$emit('update', pagination)" />

      <OButton
        icon-right="chevron_right"
        :disable="props.slotProps.isLastPage"
        class="!text-18 text-neutral-70 rounded-[21px] !min-w-[3rem]"
        secondary
        size="sm"
        @click="goNext()">
        
      </OButton>
    </div>
  </footer>
</template>

<script setup>
import { computed, ref } from 'vue'
import GLOBAL from 'utils/GLOBAL'
import OButton from 'components/Button/OButton.vue'
import OSelect from 'components/Select/OSelect.vue';

const { exportTable } = GLOBAL

const emit = defineEmits(['update'])

const props = defineProps({
  rows: { type: Array, default: () => [] },
  columns: { type: Array, default: () => [] },
  slotProps: { type: Object, default: () => ({}) },
  pagination: { type: Object, default: () => ({}) },
  downloadable: { type: Boolean, default: false },
  position: { type: String, default: 'right' },
  printButton: { type: Boolean, default: false },
  showRowsPerPage: { type: Boolean, default: false },
})

const paginationFooter = ref(props.pagination)

const pagesNumber = computed(() => {
  const total = props.pagination?.rowsNumber || props.rows.length
  return Math.ceil(total / props.pagination.rowsPerPage)
})

function goNext() {
  props.slotProps.nextPage()
  paginationFooter.value.page++
  emit('update', paginationFooter.value)
}

function goPrev() {
  props.slotProps.prevPage()
  paginationFooter.value.page--
  emit('update', paginationFooter.value)
}
</script>

<style lang="sass" scoped>

.table-footer-base
  .q-pagination
    
    :deep(.q-pagination__middle),
    :deep(.q-pagination__content)
      gap: .5rem

    :deep(.q-btn)
      width: 2rem
      height: 2rem
      border: 1px solid rgba(var(--neutral-100),0.1)
      color: rgb(var(--neutral-70))
      font-size: .875rem
      margin: auto
      padding:  0 !important

      &.bg-primary .q-btn__content
        color: #FFF !important

      &:before
        box-shadow: initial !important
      
  :deep(.icon-opacity .q-icon)
    color: #F0F !important

  :deep(.q-btn.disabled)
    opacity: 1 !important
    cursor: not-allowed
    background: rgb(var(--neutral-30))
    border-color: rgb(var(--neutral-30))

    .q-btn__content
      color: #09121C66 !important


// .body--light
//   .table-footer-base
//     :deep(.icon-opacity .q-icon)
//       color: #999ca4
//     :deep(.q-btn.disabled)
//       opacity: 1 !important
//       background: rgba(var(--neutral-100), 0.1)
//       color: rgba(var(--neutral-100), 0.4)
//     .q-pagination :deep(.q-btn)
//       color: rgb(var(--neutral-70)) !important
//       &.bg-primary
//         color: rgb(var(--white)) !important
//         border: transparent


.pagination-wrapper
  display: flex
  align-items: center
  gap: .5rem
  &[position='right']
    margin-left: auto
  &[position='center']
    margin-left: auto
    margin-right: auto
  @media (max-width: 1024px)
    margin-left: 0
    padding-bottom: .5rem
</style>
