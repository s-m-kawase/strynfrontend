<template>
  <div class="bg-white p-24">
    <div class="flex items-center justify-between">
      <div class="">
        <div class="flex items-center">
          <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-menu-restaurant"
          ></q-icon>
          <h1 class="text-title-2 titulo">{{ ultimoCardapio?.nome }}</h1>
        </div>
        <p class="subtitulo text-title-6 mt-6 md:mb-16">
          Este é o seu cardápio. Aqui você define quais itens os clientes vão
          poder pedir pelo Stryn.
        </p>
      </div>
      <div class="xs:flex-1">
        <OButton
          size="md"
          class="md:!w-full"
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

    <div class="mt-32">
      <div class="flex sm:flex-col gap-24 items-center">
        <div class="select-box ">
          
          <o-select
            v-model="categoriaSelecionada"
            :options="options"
            option-value="id"
            option-label="nome"
            size="lg"
            behavior="menu"
            label="Categorias"
            :dropdown-icon="`img: ${arrowSelect}`"
            class="w-full mr-6 max-w-[320px]"
            @update:model-value="
              $emit('categoriaSelecionada', categoriaSelecionada)
            "
          ></o-select>
          <OButton
            size="lg"
            primary
            icon="svguse:/icons.svg#icon-Plus"
            class="h-full w-48 botao-adiciona xs:w-full"
            @click="openCategoriaCreateModal"
          >
          </OButton>
        </div>

        <o-input
          class="flex-1 w-full"
          size="lg"
          debounce="300"
          v-model="search"
          @update:model-value="$emit('search', search)"
          placeholder="Search"
          clearable
        >
          <template v-slot:prepend>
            <q-icon
              class="h-full"
              size="1.2rem"
              name="svguse:/icons.svg#icon-search"
            ></q-icon>
          </template>
        </o-input>
      </div>
      <p
        class="mt-8 text-neutral-60"
        :class="categoriaSelecionada?.id ? 'opacity-0' : ''"
      >
        Selecione uma categoria para visualizar os itens.
      </p>
    </div>
  </div>
</template>

<script setup>
import { watch, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import {useCategoriasStore} from 'stores/categorias/categorias.store.js'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import OInput from 'src/components/Input/OInput.vue'
import arrowSelect from 'src/assets/img/arrow.svg'

const {produtos, search, initialResult } = storeToRefs(
  useCardapioStore()
)

const {categoriaSelecionada} = storeToRefs(useCategoriasStore());

const { clearInputModels } = useCardapioStore()
const openProdutoCreateModal = inject('openProdutoCreateModal')
const openCategoriaCreateModal = inject('openCategoriaCreateModal')
const ultimoCardapio = inject('ultimoCardapio');

const props = defineProps({
  options: Array,
})

watch(
  () => categoriaSelecionada,
  () => {
    initialResult.value = produtos.value
  }
)

watch(
  () => search,
  () => {
    console.log('mudou search')
    const newResult = initialResult.value.filter((produto) => {
      if (
        produto.nome
          .toLocaleLowerCase()
          .includes(String(search.value).toLocaleLowerCase())
      ) {
        return produto
      }
      const categories = produto.categoria_read.filter((categoria) => {
        if (
          categoria.nome
            .toLocaleLowerCase()
            .includes(String(search.value).toLocaleLowerCase())
        ) {
          return produto
        }
        return false
      })
      return categories[0]
    })
    produtos.value = newResult

    if (!search.value) {
      produtos.value = initialResult.value
    }
  },
  { deep: true }
)
</script>

<style lang="sass" scoped>
.q-table__bottom
  justify-content: center
  font-size: .75rem
  font-weight: 300
.botao-adicionar
  .q-btn__content
    font-size: 1.5rem


.select-box
  display: flex
  min-width: 320px
  max-width: 320px
  flex-wrap: nowrap
  @media (max-width: 599px)
    display: grid
    min-width: auto
    max-width: auto
    width: 100%
    grid-template-columns: 1fr 48px
    gap: .375rem

</style>
