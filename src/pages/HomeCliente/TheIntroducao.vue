<template>
  <div class="px-20 introducao-loja" >
    <div class="flex items-end gap-12">
      <div class="w-96 h-96 rounded-md overflow-hidden">
        <q-img :src="restaurante?.logo ? restaurante.logo : imgPlaceholder" class="w-full h-full object-cover" />
      </div>
      <h2 class="text-title-5 text-neutral-100">{{ restaurante?.nome }}</h2>
    </div>
    <div class="py-12">
      <p class="text-neutral-75 text-paragraph-3">
        {{ restaurante?.descricao }}
      </p>

    </div>
  </div>


</template>

<script setup>
import { ref,inject } from 'vue'
import Logo from 'src/assets/img/logo-stryn.png'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const props = defineProps({
  restaurante: Object,
})
</script>

<style lang="sass" scoped></style>
