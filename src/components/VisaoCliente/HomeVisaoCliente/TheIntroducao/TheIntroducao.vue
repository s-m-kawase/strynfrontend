<template>
  <div class="px-20 bg-neutral-20 introducao-loja">
    <div class="flex items-end">
      <q-img :src="Logo" width="96px" />
      <h2 class="ml-12 text-title-5 text-neutral-100">Mega Matte</h2>
    </div>
    <p class="text-neutral-75 mt-12 text-paragraph-3">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. At curabitur
      vitae eu risus, risus varius ut. Commodo aliquet venenatis, elit quis
      metus. Dapibus.
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Logo from 'src/assets/img/logo-stryn.png'
</script>

<style lang="sass" scoped></style>
