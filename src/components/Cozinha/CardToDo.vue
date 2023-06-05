<template>
  <q-list class="card-todo">
    <div
      class="titulo  "
    >
      <h3 class="text-caps-3">A Preparar</h3>
    </div>
    {{ itens }}
    <ItemToDo :item="item" />
  </q-list>
</template>


<script setup>
import {ref} from 'vue';
import ItemToDo from './ItemToDo.vue';

const props = defineProps({
  item: {
    type: Array,
    required: true
  },
  status: {
    type: String,
    required: true
  }
})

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
