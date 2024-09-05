<template>
  <div class="p-24">
    <div class="flex items-center justify-between">
      <div class="col-1">
        <div class="flex items-center">
          <q-icon size="1.5rem" name="svguse:/icons.svg#icon-sale"></q-icon>
          <h1 class="text-title-2 titulo">Cupons</h1>
        </div>
        <p class="subtitulo text-title-6 mt-6">Veja todos os cupons Stryn.</p>
      </div>
      <div class="col-2">
        <o-button
          size="md"
          class="sm:!w-full mr-8 xs:mr-0"
          primary
          @click="$emit('click:open')"
          >Cadastrar cupom</o-button
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import OButton from 'components/Button/OButton.vue'
const emit = defineEmits(['click:open'])
</script>

<style lang="sass">
.q-table__bottom
  justify-content: center
  font-size: .75rem
  font-weight: 300
.botao-adicionar
  .q-btn__content
    font-size: 1.5rem
</style>
