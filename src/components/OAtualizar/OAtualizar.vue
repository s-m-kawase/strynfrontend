<template>
  <div class="flex items-center">
    <p v-if="horarioAtualizacao" class="text-neutral-75 text-paragraph-2 mr-16">
      Última atualização: {{ horarioAtualizacao }}
    </p>
    <OButton secondary class="btn-tab" size="md" @click="$emit('atualizar')"
      >Atualizar</OButton
    >
  </div>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
import { ref, computed } from 'vue'

const props = defineProps({
  horarioAtualizacao: {
    type: String,
    default: '',
  },
})
</script>
