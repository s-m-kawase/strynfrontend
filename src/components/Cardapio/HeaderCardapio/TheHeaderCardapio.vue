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
          @click="$emit('openModal', 'right', 'novo-item')"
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
          class="h-full w-48"
          @click="$emit('openModal', 'right', 'nova-categoria')"
        >
        </OButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { storeToRefs } from 'pinia'

const { getCategorias, isLoading } = useCardapioStore()

const { categorias } = storeToRefs(useCardapioStore())

const categoriaSelecionada = ref('')

const options = ref([])

onMounted(async () => {
  await getCategorias()
  options.value = categorias.value
})
</script>
