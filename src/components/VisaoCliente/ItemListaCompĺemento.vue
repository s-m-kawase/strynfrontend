<template>
  <q-item
    v-if="type === 'single'"
    tag="label"
    clickable
    v-ripple="false"
    class="px-20 py-0 flex items-center h-80"
  >
    <q-item-section>
      <q-item-label>
        <p class="text-paragraph-2 text-neutral-100 font-light">{{ title }}</p>
        <span class="text-paragraph-3 text-neutral-75 font-light">
          {{ subtitle }}
        </span>
      </q-item-label>
    </q-item-section>

    <q-item-section>
      <ORadio
        class="ml-20"
        @update:model-value="(value) => $emit('update:model-value', value)"
        :val="value"
        :model-value="modelValue"
        left-label
        size="sm"
      />
    </q-item-section>
  </q-item>

  <q-item
    v-else-if="type === 'multiple'"
    clickable
    tag="label"
    v-ripple="false"
    class="px-20 py-0 flex items-center h-80 gap-4"
  >
    <q-item-label class="flex-1">
      <p class="text-paragraph-2 text-neutral-100 font-light one-line">
        {{ title }}
      </p>
      <span class="text-paragraph-3 text-neutral-75 font-light">
        {{ subtitle }}
      </span>
    </q-item-label>

    <div class="w-56 h-56 overflow-hidden rounded-md relative">
      <img
        class="absolute w-full object-cover h-full inset-0 m-0"
        src="https://plus.unsplash.com/premium_photo-1663852297267-827c73e7529e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHwxfHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=500&q=60"
        alt=""
      />
    </div>

    <InputNumberCliente
      class="ml-20"
      @update:model-value="(value) => $emit('update:model-value', value)"
      :model-value="modelValue"
    />
  </q-item>
</template>

<script>
export default { inheritAttrs: false }
</script>

<script setup>
import { ref } from 'vue'
import InputNumberCliente from '../Input/InputNumberCliente.vue'
import OInput from '../Input/OInput.vue'
import ORadio from '../Radio/ORadio.vue'

const props = defineProps({
  id: [Number, String],
  title: String,
  subtitle: String,
  modelValue: [String, Number],
  value: [Number, String],
  type: String,
})

const emit = defineEmits(['update:model-value'])
</script>

<style lang="sass" scoped>
.text-paragraph-2
  font-weight: 300
</style>
