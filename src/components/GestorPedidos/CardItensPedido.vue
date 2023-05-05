<template>

  <q-card class="card-itens " flat>
      <div class="card-itens-header border-b border-b-neutral-30 border-dashed ">
        <h3 class="text-neutral-100 text-title-6">Cliente</h3>
      </div>
      <q-list>

        
      </q-list>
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
  