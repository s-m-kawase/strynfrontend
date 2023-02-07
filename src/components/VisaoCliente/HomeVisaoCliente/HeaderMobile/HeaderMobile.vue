<template>
  <div class="mb-[64px]">
    <q-header class="header-wrapper fixed top-0 bg-white">
      <OButton tertiary flat round dense class="q-mr-sm">
        <q-icon
          size="1.20rem"
          name="svguse:/icons.svg#icon-arrow-left"
        ></q-icon>
      </OButton>
      <h2 class="header-title two-lines text-title-9 text-neutral-80">
        {{ title }}
      </h2>
      <!-- <a href="#">Limpar</a> -->
    </q-header>
  </div>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
import { ref, defineProps } from 'vue'

const props = defineProps({
  title: String,
})
</script>

<style lang="sass">
.header-wrapper
  display: flex
  align-items: center
  gap: .75rem
  padding: .9375rem 1.25rem
  background: white
  box-shadow: 0px 1px 6px rgba(51, 119, 255, 0.08)

.header-title
  font-weight: lighter
  text-transform: uppercase
  letter-spacing: 1px
  width: 263px
  text-align: center
</style>
