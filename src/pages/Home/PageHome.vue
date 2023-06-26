<template>
  <div>
    <StoreHeader></StoreHeader>
    <div class="main-container">
      <TabLink/>
      <TheAcompanhamento class="mt-16"></TheAcompanhamento>
      <TheDesempenho class="mt-16"></TheDesempenho>
    </div>
  </div>
  </template>
  

<script setup>
import { onMounted, ref,provide, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useRestauranteStore } from 'src/stores/restaurante/restaurante.store.js'
import { useHomeAdministrativaStore } from 'stores/homeAdministrativa/homeAdministrativa.store.js'
import StoreHeader from 'src/components/Home/StoreHeader.vue'
import TabLink from 'src/components/Home/TabLinks.vue'
import TheAcompanhamento from 'src/components/Home/TheAcompanhamento.vue'
import TheDesempenho from 'src/components/Home/TheDesempenho.vue'



const {getRestaurante} = useRestauranteStore();
const {restaurante } = storeToRefs(useRestauranteStore())
const {ticketMedioHoje, ticketMedioMes} = storeToRefs(useHomeAdministrativaStore())
const {getTicketsHoje, getTicketsMes } = useHomeAdministrativaStore()

provide('restaurante', restaurante)



onMounted(async()=>{
  await getRestaurante();
  await getTicketsHoje();
  await getTicketsMes();
})

</script>

<style lang="sass">

body
  --top-size: calc(var(--header-base-height))
  --bottom-size: 3rem

.home-page-container
  margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
</style>
