<template>
  <q-footer bordered class="bg-white text-primary">
    <q-tabs
      no-caps
      active-color="primary-pure"
      indicator-color="transparent"
      class="text-neutral-100"
      v-model="menuTab"
      narrow-indicator
    >
      <q-tab name="home" class="menu-item font-thin p-8">
        <q-icon size="1.5rem" name="svguse:/icons.svg#icon-home"></q-icon>
        <p class="text-paragraph-4">Início</p>
      </q-tab>
      <q-tab name="search" class="menu-item font-thin">
        <q-icon
          size="1.5rem"
          color="red"
          name="svguse:/icons.svg#icon-search"
        ></q-icon>
        <p class="text-paragraph-4">Buscar</p>
      </q-tab>
      <q-tab name="order" class="menu-item font-thin">
        <q-icon
          size="1.5rem"
          color="red"
          name="svguse:/icons.svg#icon-order"
        ></q-icon>
        <p class="text-paragraph-4">Pedidos</p>
      </q-tab>
      <q-tab name="profile" class="menu-item font-thin">
        <q-icon
          size="1.5rem"
          color="red"
          name="svguse:/icons.svg#icon-user"
        ></q-icon>
        <p class="text-paragraph-4">Perfil</p>
      </q-tab>
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref } from 'vue'
const menuTab = ref('inicio')
</script>
