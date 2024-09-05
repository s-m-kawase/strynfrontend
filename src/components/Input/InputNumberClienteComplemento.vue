<template>
  <Transition name="fade">
    <div
      v-if="modelValue > 0"
      class="counter-wrapper border border-neutral-30 top-0 right-0 bg-white"
    >
      <button
        :class="{ 'pointer-events-none opacity-20': disableDecrement }"
        type="button"
        class="w-32 h-32 p-0 grid place-items-center"
        @click.prevent.stop="
          () => modelValue !== 0 && $emit('update:model-value', modelValue - 1)
        "
      >
        <q-icon
          size="20px"
          name="remove"
          :class="{ 'text-alert-error': modelValue === 1 }"
        ></q-icon>
      </button>

      <q-input
        :readonly="true"
        :model-value="modelValue"
        @update:model-value="handleInputChange"
        class="text-neutral-100 w-32"
      ></q-input>
      <button
        :class="{ 'pointer-events-none opacity-20': disableAdd }"
        type="button"
        class="w-32 h-32 p-0 grid place-items-center"
        @click.prevent.stop="() => $emit('update:model-value', modelValue + 1)"
      >
        <q-icon size="20px" name="add"></q-icon>
      </button>
    </div>

    <div
      v-else
      @click.prevent.stop="(e) => handleClick(e)" 
      class="w-32 h-32 p-0 grid place-items-center ml-auto"
      :class="{ 'pointer-events-none opacity-20': disableAdd }"
    > 
      <q-icon size="20px" name="add"></q-icon>
    </div>
  </Transition>
</template>

<script setup>
import { inject, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0,
  },
  value: [Number, String],

  disableAdd: {
    type: Boolean,
    default: false,
  },
  disableDecrement: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['update:model-value'])

function handleClick(e) {
  handleInputChange(1)
}

function handleInputChange(value) {
  if (props.disableAdd) return
  emit('update:model-value', value)
}
</script>

<style lang="sass" scoped>
.counter-wrapper
  display: flex
  align-items: center
  border-radius: 6px
  width: max-content
  box-shadow: 0px 4px 6px rgba(33, 36, 41, 0.15), 0px 0px 2px rgba(33, 36, 41, 0.1)

  :deep(.q-field)
    --input-size: 32px

  :deep(.q-field__native)
    text-align: center
</style>
