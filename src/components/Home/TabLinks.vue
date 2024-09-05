<template>
  <q-list class="grid grid-cols-3 mt-16 sm:gap-8 gap-16" tag="ul">
    <TabLinkVue
      title="Cardápio"
      name="svguse:/icons.svg#icon-menu-restaurant"
      link="/cardapio"
    />
    <TabLinkVue
      title="Pedidos"
      link="/pedidos"
      name="svguse:/icons.svg#icon-Notes"
    />
    <TabLinkVue
      title="Financeiros"
      link="/financeiro"
      name="svguse:/icons.svg#icon-dollar-cash-circle"
    />
  </q-list>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import TabLinkVue from './TabLink.vue'

const router = useRoute()
</script>

<style lang="sass"></style>
