<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
    :class="{ 'height-footer': heightFooter }"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full h-screen lg:max-w-[350px] lg:mx-auto"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Sacola" :showButton="true" @click:close="close()" />
      <q-form ref="form" @submit.prevent="submitAForm">
        <q-list
          class="border-b border-b-neutral-30 mt-[76px] rounded-md mx-20 overflow-hidden flex flex-col gap-12"
        >
          <ItemSacola
            subtitle="Nº da sua mesa"
            title="-"
            buttonMessage="Selecione"
            :showIcon="false"
            @click="handleClickModalMesa"
          />

          <ItemSacola
            subtitle="Tempo estimado"
            title="15 - 20 min"
            :showIcon="true"
          />

          <CardResumoValores />

          <ItemSacola
            title="Formas de pagamento"
            buttonMessage="Selecione"
            :showIcon="false"
          />


          <div clickable v-ripple class="item-sacola2 border border-neutral-30">
            <p
              class="text-neutral-100 text-title-6 p-12 border-b border-b-neutral-30 border-dashed"
            >
              Resumo de valores
            </p>

            <div class="flex flex-col gap-6 p-12">
              <div class="flex justify-between items-center">
                <p class="text-neutral-75 text-title-9">Subtotal</p>
                <p class="text-neutral-100 text-title-9 ml-2">
                  <span class="text-neutral-75 text-paragraph-4">R$</span>
                  140,50
                </p>
              </div>

              <div class="flex justify-between items-center">
                <p class="text-neutral-75 text-paragraph-3">
                  10% - Taxa de atendimento
                </p>
                <p class="text-neutral-100 text-title-9 ml-2">
                  <span class="text-neutral-75 text-paragraph-4">R$</span>
                  40,00
                </p>
              </div>

              <div class="flex justify-between items-center text-neutral-100">
                <p class="text-title-9">Total</p>
                <p class="text-title-9 ml-2">
                  <span class="text-paragraph-4">R$</span>
                  177,50
                </p>
              </div>
            </div>
          </div>
        </q-list>
        <q-footer
          bordered
          class="bg-white text-primary px-20 pt-8 pb-32 lg:max-w-[350px] lg:mx-auto"
        >
          <q-item clickable v-ripple class="flex flex-col !p-0">
            <q-item-section class="!ml-0">
              <OButton size="lg" primary type="submit" class="w-full">
                <span class="text-paragraph-3 !font-normal">
                  Selecione a sua mesa</span
                >
              </OButton>
            </q-item-section>
          </q-item>
        </q-footer>
      </q-form>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import ItemSacola from 'src/components/VisaoCliente/ItemSacola.vue'
import OButton from 'src/components/Button/OButton.vue'
import ModalSelecaoMesa from 'src/components/Modal/ModalSelecaoMesa.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import useStripePayment from 'composables/useStripePayment'
import { loadStripe } from '@stripe/stripe-js'
import { api } from 'boot/axios'

const sacola = inject('sacola')

const stripePromise = loadStripe(
  'pk_test_51MPlr3BEkVZTqnMriC79cnxE25S3mGd0233mmiGhX24PjQmEiKdLhdZ9161aIXBKboI9GoOm8fmf4Rf3ClYRIRpU009QkhzrPT'
)

const stripe = ref(null)

const { cardElement, setupStripeElements, createPaymentMethod } =
  useStripePayment()

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
  heightFooter: { type: Boolean, default: true },
})

function submitAForm() {
  api
    .get('http://localhost:8000/create-checkout-session/', { params: sacola })
    .then(function ({ data }) {
      stripe.value
        .redirectToCheckout({
          sessionId: data.session_id,
        })
        .then(function (result) {
          console.log(result)
        })
    })
}


onMounted(async () => {
  stripe.value = await stripePromise
})
</script>

<style lang="sass" scoped>
.resumo
  border-radius: 6px
  display: flex
  flex-direction: column
  background: white
</style>
