<template>
  <q-card class="card-pagamento " flat>
    <div class="card-pagamento-header border-b border-b-neutral-30 border-dashed ">
      <h3 class="text-neutral-100 text-title-6">Pagamento</h3>
    </div>
    <div class="card-pagamento-content">
      <q-icon size="1.5rem" name="svguse:/icons.svg#icon-card"></q-icon>
      <div class="flex flex-col ml-16">
          <p class="text-neutral-75 paragraph-8">{{forma_pagamento}}</p>
          <!-- <p class="text-neutral-100 text-paragraph-8 mt-2">{{numero_cartao}}</p> -->
      </div>
    </div>
  </q-card>
</template>

<script setup>


const props = defineProps({
  forma_pagamento: {
    type: String,
  },
  // numero_cartao: {
  //   type: String,
  //   default: '5487 4567 1579 ****'
  // }
})

</script>

<style lang="sass" scoped>
.card-pagamento 
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  .card-pagamento-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  .card-pagamento-content
    padding: .75rem
    display: flex
    align-items: center

</style>
