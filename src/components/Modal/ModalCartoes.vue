<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
    :full-width="true"
    :full-height="true"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full "
      style="background-color: #f8f9fa"
    >
      <HeaderMobile
        title="Termos de uso"
        @click:close="close()"
        
      />
      <q-page-container class="lg:max-w-[350px] lg:mx-auto">
    

      </q-page-container>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'

const props = defineProps({
  /**
   * @summary Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})



const slide = 'snap-start'


</script>
