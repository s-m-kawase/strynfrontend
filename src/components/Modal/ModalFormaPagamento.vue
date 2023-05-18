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
      <HeaderMobile title="Formas de Pagamento" @click:close="close()" />
      <q-page-container class="lg:max-w-[350px] lg:mx-auto mt-12 px-20">
        <q-page>
          <div class="mt-20">
            <p class="text-paragraph-2 mb-6">Pagamento na mesa</p>
       
            <q-list class="flex flex-col gap-12">
              <ItemPagamento
                title="Pagar na mesa"
                icon="svguse:/icons.svg#icon-payment"
                @click="handleClick('Pagamento na mesa')"
    
              />
              <q-separator spaced />
              <p class="text-paragraph-2 mb-6">Pagamento online</p>
              
              <ItemPagamento
                title="Pagar no Cartão crédito / débito"
                icon="svguse:/icons.svg#icon-payment"
                @click="handleClick('Pagamento online')"
              />
            </q-list>
 
          </div>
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
const formaPagamento = inject('formaPagamento');

const valor = ref('');

function handleClick(forma) {
  formaPagamento.value = forma
  props.close()
}


</script>

<style scoped lang="sass"></style>
