<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
    :class="{'height-footer':heightFooter}"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full h-screen lg:max-w-[350px] lg:mx-auto"
      style="background-color: #f8f9fa"
    >
    
      <HeaderMobile title="Sacola" :showButton="true" @click:close="close()"  />

      <SacolaResumo @openModalPagamento="modalPagamento.open()"></SacolaResumo>

    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import SacolaResumo from 'src/components/Sacola/SacolaResumo.vue'
import OButton from 'components/Button/OButton.vue'


const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
  heightFooter: { type: Boolean, default:true},
})



const { sacola } = inject('sacola')

const { modalPagamento } = inject('modalPagamento')



</script>

<style lang="sass" scoped>

  .height-footer 
    height: calc(100vh - var(--q-footer-height))

</style>
