<template>
  <q-item
    clickable
    v-ripple
    class="item-wrapper border border-neutral-30"
    @click="handleClick(id)"
  >
    <q-icon size="24px" :name="icon"></q-icon>
    <p class="text-neutral-100 ml-6 mr-auto">{{ title }}</p>
    <q-icon size="12px" name="arrow_forward_ios"></q-icon>
  </q-item>
</template>

<script setup>
const props = defineProps({
  id: [Number, String],
  title: String,
  icon: String,
})

const emit = defineEmits(['click:open'])

function handleClick(id) {
  emit('click:open', id)
}
</script>

<style lang="sass" scoped>
.item-wrapper
  padding: 28px 24px
  background: white
  border-radius: 6px
  display: flex
  justify-content: space-between
  align-items: center
</style>
