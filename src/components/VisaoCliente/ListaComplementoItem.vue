<template>
  <q-item
    v-if="type === 'single'"
    tag="label"
    :clickable="true"
    v-ripple="true"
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
    v-ripple.stop
    class="px-20 py-0 flex items-center h-80 gap-4 border-b border-neutral-30"
    @click.prevent.stop="handleClick"
  >
    <q-item-label class="flex-1">
      <p class="text-paragraph-5 text-neutral-100 font-light two-lines">
        {{ title }}
      </p>
      <p class="text-paragraph-7 text-neutral-75 font-light mt-4">
        {{ subtitle }}
      </p>
      <p class="mt-4 text-neutral-75 text-paragraph-6">+ {{ price }}</p>
    </q-item-label>
    <div class="relative flex items-center w-[108px]">
      <img
        class="w-56 h-56 object-cover inset-0 m-0"
        :src="img ? img : imgPlaceholder"
        alt=""
      />

      <InputNumberClienteComplemento
        class="absolute right-0 top-2/4 -translate-y-2/4"
        @update:model-value="handleClickInput"
        :model="model"
        :model-value="modelValue"
        :disableAdd="qntMaxima"
      />
    </div>
  </q-item>
</template>

<script>
export default { inheritAttrs: false }
</script>

<script setup>
import { ref, computed } from 'vue'
import InputNumberClienteComplemento from 'src/components/Input/InputNumberClienteComplemento.vue'
import OInput from 'src/components/Input/OInput.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const props = defineProps({
  id: [Number, String],
  title: String,
  subtitle: String,
  modelValue: [String, Number],
  value: [Number, String],
  type: String,
  img: String,
  price: String,
  model: {
    type: Number,
    default: 0,
  },
  quantidadeMaxima: {
    required: true,
    type: Number,
  },
  quantidadeTotalAdicionada: {
    required: true,
    type: Number,
  },
})

const qntMaxima = computed(() => {
  return props.quantidadeTotalAdicionada >= props.quantidadeMaxima
})

const emit = defineEmits(['update:model-value'])

function handleClick() {
  if (props.modelValue === 0) emit('update:model-value', 1)
}

function handleClickInput(value) {
  if (value > props.quantidadeMaxima) return
  emit('update:model-value', value)
}
</script>

<style lang="sass" scoped></style>
