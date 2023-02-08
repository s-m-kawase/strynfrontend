<template>
  <q-footer bordered class="bg-white text-primary">
    <q-tabs
      no-caps
      active-color="primary-pure"
      indicator-color="transparent"
      v-model="menuTab"
      narrow-indicator
      dense
    >
      <ItemMenu
        title="Início"
        name="inicio"
        icon="svguse:/icons.svg#icon-home"
      />
      <ItemMenu
        title="Buscar"
        name="buscar"
        icon="svguse:/icons.svg#icon-search"
      />
      <ItemMenu
        title="Pedidos"
        name="pedidos"
        icon="svguse:/icons.svg#icon-order"
      />
      <ItemMenu
        title="Perfil"
        name="perfil"
        icon="svguse:/icons.svg#icon-user"
      />
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref } from 'vue'
import ItemMenu from 'src/components/VisaoCliente/ItemMenu/ItemMenu.vue'

const menuTab = ref('inicio')
</script>
