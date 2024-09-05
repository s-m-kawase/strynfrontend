<template>
  <q-list class="card-todo">
    <div
      class="titulo  "
    >
      <h3 class="text-caps-3">A Preparar</h3>
    </div>
    <ItemToDo v-for="item in itens_pedido" :key="item.id" :item="item" @click="$emit('atualizar-item-pedido', item.id, item.item_pronto)" :status_pedido="status_pedido" />
  </q-list>
</template>


<script setup>
import {ref} from 'vue';
import ItemToDo from './ItemToDo.vue';

const props = defineProps({
  itens_pedido: {
    type: Array,
    required: true
  },
  status_pedido: {
    type: String,
    required: true
  }
})

const emits = defineEmits(['atualizar-item-pedido'])

</script>


<style lang="sass" scoped>

.card-todo
  background: red
  border: 1px solid rgba(var(--neutral-30),1)
  background: rgba(var(--white),1)
  .titulo
    text-transform: uppercase
    color: rgb(var(--neutral-75))
    background: rgba(var(--neutral-30),1)
    padding: .5rem 1rem

</style>
