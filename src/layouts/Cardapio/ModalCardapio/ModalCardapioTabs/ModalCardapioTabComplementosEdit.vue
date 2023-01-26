<template>
  <q-scroll-area>
    <div class="complementos-container">
      <div class="titulo-secao-modal">
        <h3 class="text-title-4 leading-6 text-neutral-100">Complementos</h3>
        <p class="text-paragraph-2 text-neutral-75">
          Seu item tem complementos pra ficar ainda mais gostoso? Indique aqui.
        </p>
      </div>
      <div class="mt-12">
        <o-button
          secondary
          size="lg"
          @click="$emit('openModal', 'right', 'novo-complemento')"
          >Novo grupo de complementos</o-button
        >
      </div>
    </div>
  </q-scroll-area>
</template>

<script setup>
import { ref, defineEmits, watch } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
</script>

<style lang="sass">
.complementos-container
  padding: 2rem 1.5rem 1.5rem 1.5rem
  .titulo-secao-modal
    h3
      font-weight: 300
    p
      font-weight: 300
</style>
