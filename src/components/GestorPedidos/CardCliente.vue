<template>

<q-card class="card-cliente " flat>
    <div class="card-cliente-header border-b border-b-neutral-30 border-dashed ">
      <h3 class="text-neutral-100 text-title-6">Cliente</h3>
    </div>
    <div class="card-cliente-content">  
      <div class="flex items-center">
        <h3 class="text-paragraph-1 text-neutral-100">{{ nome_cliente }}</h3> 
        <span class="block text-primary-pure ml-12 text-paragraph-8" v-if="novo_cliente">Cliente novo!</span>
      </div>
      <p class="text-paragraph-2 text-neutral-100 mt-8">{{celular_cliente}}</p>   
    </div>
  </q-card>
</template>


<script setup>

const props = defineProps({
  nome_cliente: {
    type: String,
    default: 'Leandro'
  },

  novo_cliente: {
    type: Boolean,
    default: true
  },

  celular_cliente:{
    type: String,
    default: '(99) 99888 8748'
  },
  

})



</script>


<style lang="sass" scoped>
.card-cliente 
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem


</style>
