<template>
  <div 
    class="flex items-center border border-neutral-30 rounded-md px-4 w-fit bg-white" 
    :class="{'shadow-lg': shadow}"
    >
        <q-btn flat style="max-width: 20px" @click="decrementItem">
          <q-icon
            name="svguse:/icons.svg#icon-remover"
          ></q-icon>
        </q-btn>
        <q-input 
          style="max-width: 36px; height: 40px"
          v-model.number="qtdeItems"
          class="qtde h-40"
        />
        <q-btn flat style="max-width: 20px" @click="incrementItem">
          <q-icon
            name="svguse:/icons.svg#icon-adicionar"
          ></q-icon>
        </q-btn>
      </div>
</template>

<script setup>
import { ref, defineProps } from 'vue'

const props = defineProps({ 
  shadow: {
    type: Boolean,
    default: false,
  },
 })

const qtdeItems = ref(1)
const incrementItem = () => {
  if(qtdeItems.value < 100) qtdeItems.value++
}

const decrementItem = () => {
  if(qtdeItems.value > 1) qtdeItems.value--
}
</script>
