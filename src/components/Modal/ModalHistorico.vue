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
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Histórico de transação" @click:close="close()" />
      <q-page-container class="lg:max-w-[350px] lg:mx-auto mt-12 px-20">
        <q-page>
    
        </q-page>
      </q-page-container>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ItemPagamento from 'src/components/VisaoCliente/ItemPagamento.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import MasterCardLogo from 'src/assets/img/mastercard.png'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'
import axios, { api } from 'boot/axios'

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})
</script>

<style scoped lang="sass">

.grid-pagamento
  display: grid
  grid-template-columns: minmax(5rem, 6.5rem) 1fr
  gap: .75rem
</style>
