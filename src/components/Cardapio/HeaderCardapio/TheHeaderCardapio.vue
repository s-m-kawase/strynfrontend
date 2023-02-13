<template>
  <div class="bg-white p-24">
    <div class="flex items-center justify-between">
      <div class="col-1">
        <div class="flex items-center">
          <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-menu-restaurant"
          ></q-icon>
          <h1 class="text-title-2 titulo">Cardápio</h1>
        </div>
        <p class="subtitulo text-title-6 mt-6">
          Este é o seu cardápio. Aqui você define quais itens os clientes vão
          poder pedir pelo Stryn.
        </p>
      </div>
      <div class="col-2">
        <OButton
          size="md"
          primary
          @click="
            () => {
              openProdutoCreateModal()
              clearInputModels()
            }
          "
          >Novo item ao cardápio</OButton
        >
      </div>
    </div>
    <div class="grid grid-cols-2 mt-32">
      <div class="select-box w-full flex flex-nowrap">
        <o-select
          v-model="categoriaSelecionada"
          :options="options"
          option-value="id"
          option-label="nome"
          size="lg"
          behavior="menu"
          label="Categorias"
          class="w-full mr-6 max-w-[320px]"
          @update:model-value="
            $emit('categoriaSelecionada', categoriaSelecionada)
          "
        ></o-select>
        <OButton
          size="md"
          primary
          icon="svguse:/icons.svg#icon-Plus"
          class="h-full w-48 botao-adicionar"
          @click="openCategoriaCreateModal"
        >
        </OButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
const { categoriaSelecionada } = storeToRefs(useCardapioStore())
const { clearInputModels } = useCardapioStore()
const openProdutoCreateModal = inject('openProdutoCreateModal')
const openCategoriaCreateModal = inject('openCategoriaCreateModal')
const props = defineProps({
  options: Array,
})

// watch(
//   () => props.options,
//   (options) => {
//     // categoriaSelecionada.value = options[0]
//   }
// )
</script>

<style lang="sass">
.q-table__bottom
  justify-content: center
  font-size: .75rem
  font-weight: 300
.botao-adicionar
  .q-btn__content
    font-size: 1.5rem
</style>
