<template>
  <div
    class="counter-wrapper border border-neutral-30"
    :class="{ 'shadow-lg': shadow }"
  >
  <OButton size="sm" tertiary class="!py-0 px-20" @click.stop="$emit('decrement')" :disable="quantidade <= 1">
      <q-icon size="20px" name="remove" > </q-icon>
    </OButton>
    <!-- <OButton v-else size="sm" tertiary class="!py-0 px-20" @click="$emit('remover_item')">
      <q-icon size="20px" name="delete"> </q-icon>
    </OButton> -->
    <p class="input-quantidade text-neutral-100 flex justify-center items-center w-full">{{ quantidade }}</p>

    <OButton size="sm" tertiary class="!py-0 px-20" @click.stop="$emit('increment')">
      <q-icon size="20px" name="add"> </q-icon>
    </OButton>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OButton from 'components/Button/OButton.vue'


const props = defineProps({
  shadow: {
    type: Boolean,
    default: false,
  },
  quantidade: {
    type: Number,
    default: 1,
  },
})

const emit = defineEmits(['increment', 'decrement'])

// // const quantidadeItems = ref(1)
// const incrementItem = () => {
//   if (quantidadeItems.value < 100) quantidadeItems.value++
// }

// const decrementItem = () => {
//   if (quantidadeItems.value > 1) quantidadeItems.value--
// }
</script>

<style lang="sass" scoped>
.counter-wrapper
  display: flex
  align-items: center
  border-radius: 6px
  padding: 6px 4px
  background: white
  width: 92px
  height: 32px
  gap: 6px

  input.input-quantidade
    width: 32px
    height: 17px
    text-align: center
    font-weight: lighter
    outline: 0
</style>
