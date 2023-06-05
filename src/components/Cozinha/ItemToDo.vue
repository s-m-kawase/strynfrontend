<template>
  <q-item clickable v-ripple class="item-todo ">
    <q-item-section side class="mr-8">
      <q-item-label class="item-todo_number text-paragraph-2 text-neutral-100"
        >{{item.quantidade}}x</q-item-label
      >
    </q-item-section>
    <q-item-section>
      <q-item-label class="item-todo_title text-paragraph-2 text-neutral-100"
        >{{item.item}}</q-item-label
      >
    </q-item-section>
  </q-item>
</template>

<script setup>

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

</script>

<style lang="sass" scoped>
.item-todo 
  padding: 1rem
  height: 3.25rem
  &:not(:first-child)
    border-bottom: 1px solid rgba(var(--neutral-30),1)

</style>
