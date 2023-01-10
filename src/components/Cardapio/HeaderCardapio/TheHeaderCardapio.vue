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
    <div class="flex mt-32">
      <div class="select-box w-full">
        <o-select
          v-model="model"
          :options="options"
          size="sm"
          behavior="menu"
          label="Select SM"
          :clearable="true"
        ></o-select>
      </div>
    </div>
  </div>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
</script>
