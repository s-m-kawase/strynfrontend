<template>
  <q-footer bordered class="bg-white text-primary">
    <q-list bordered separator>
      <q-item-section
        class="py-16 flex justify-center bg-primary-pure"
        @click="$emit('openModalSacola')"
      >
        <p class="text-white text-paragraph-3 !font-normal text-center">
          Ver sacola
        </p>
      </q-item-section>
    </q-list>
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
        to="/cliente/visao-geral"
      />
      <ItemMenu
        title="Buscar"
        name="buscar"
        icon="svguse:/icons.svg#icon-search"
        to="/cliente/busca"
      />
      <ItemMenu
        title="Pedidos"
        name="pedidos"
        icon="svguse:/icons.svg#icon-order"
        to="/cliente/pedidos"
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
import ItemMenu from 'src/components/VisaoCliente/ItemMenu.vue'


const menuTab = ref('inicio')
</script>


<style lang="sass" scoped>
footer
  z-index: 3500 !important

</style>
