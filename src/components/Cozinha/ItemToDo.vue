<template>
  
  <q-item clickable v-ripple class="item-todo" :class="{
    'is-ok': item.item_pronto,
    'disabled':  status_pedido !== 'Em preparo'
  }">
    <q-item-section side class="mr-8">
      <q-item-label class="item-todo_number text-paragraph-2 text-neutral-100"
        >{{ item.quantidade }}x</q-item-label
      >
    </q-item-section>
    <q-item-section>
      <q-item-label class="item-todo_title text-paragraph-2 text-neutral-100">{{
        item.item

      }}</q-item-label>
    </q-item-section>
    
    <q-item-section side>
        <q-icon
          name="check"
          class="text-neutral-60"
          size="1.5rem"
          v-if="item.item_pronto"
      >

      </q-icon>
    </q-item-section>
  </q-item>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  status_pedido: {
    type: String,
    required: true
  }
})

console.log(props.item)
</script>

<style lang="sass" scoped>
.item-todo
  padding: 1rem
  height: 3.25rem
  &:not(:first-child)
    border-bottom: 1px solid rgba(var(--neutral-30),1)

  &.disabled
    pointer-events: none
    opacity: .5
  &.is-ok

    .item-todo_title, .item-todo_number
      text-decoration: line-through
      color: rgba(var(--neutral-60),1)
</style>
