<template>
  <div class="p-20">
    <div class="grid grid-cols-2 gap-12">
      <CardCategoria
        v-for="categoria in categorias"
        :key="categoria.id"
        :nome="categoria.nome"
        :id="categoria.id"
        @click="$emit('openModalCategoriaBusca', '2', categoria)"
        
      />
    </div>
  </div>
</template>

<script setup>
import {inject} from 'vue';
import CardCategoria from 'src/components/Busca/CardCategoria.vue';


const categorias = inject('categorias')
</script>

<style lang="sass" scoped></style>

