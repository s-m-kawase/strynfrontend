<template>
  <div>
    <q-header class="header-wrapper bg-white">
      <q-btn flat round dense class="q-mr-sm">
        <q-icon
          size="1.5rem"
          color="red"
          name="svguse:/icons.svg#icon-arrow-left"
        ></q-icon>
      </q-btn>
      <h2 class="header-title text-title-9 text-neutral-80">
        {{  title }}
      </h2>
      <a href="#">Limpar</a>
    </q-header>
  </div>
</template>

<script setup>
import { ref, defineProps } from 'vue'

const props = defineProps({ 
  limpar: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: 'Estrogonoff de frango com arroz e batata a dorê!',
  }
 })

</script>

<style lang="sass">
  .header-wrapper
    display: flex
    gap: .75rem
    padding: .9375rem 1.25rem 

  .header-title
    font-weight: lighter
    text-transform: uppercase
    width: 263px
    text-align: center
</style>
