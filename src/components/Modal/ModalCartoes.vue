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
      <HeaderMobile title="Pagamento" @click:close="close()" />
      <q-page-container class="lg:max-w-[350px] lg:mx-auto mt-12 px-20">
        <q-page>
          <div class="pb-24">
            <div class="grid-pagamento">
              <q-card
                flat
                class="w-[6.5rem] border border-neutral-30 rounded-md"
                clickable
                v-ripple
              >
                <div class="flex items-center justify-center h-full flex-col">
                  <p class="text-paragraph-8 text-primary-pure">+</p>
                  <p class="text-paragraph-8 text-primary-pure">Novo cartão</p>
                </div>
              </q-card>
              <q-card
                flat
                class="bg-neutral-30 border border-neutral-100 rounded-md overflow-hidden"
              >
                <q-card-section class="bg-neutral-30">
                  <div class="card-header">
                    <h3 class="text-paragraph-3 text-neutral-100">Crédito</h3>
                  </div>
                  <div class="flex items-center justify-between mt-16">
                    <p>**** 5489</p>
                    <q-img :src="MasterCardLogo" class="max-w-[40px]"> </q-img>
                  </div>
                </q-card-section>

                <q-card-actions align="between" class="!p-12 bg-white">
                  <OButton
                    class="w-24 h-24"
                    cancel
                    icon="svguse:/icons.svg#arrow_rounded_up"
                  ></OButton>
                  <OButton
                    class="w-24 h-24"
                    secondary
                    icon="svguse:/icons.svg#arrow_rounded_up"
                  ></OButton>
                </q-card-actions>
              </q-card>
            </div>
          </div>
          <div ref="cardElement"></div>
          <OButton primary size="lg" class="w-full mt-16" @click="submitPayment"
            >Salvar</OButton
          >
        </q-page>
      </q-page-container>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import MasterCardLogo from 'src/assets/img/mastercard.png'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'
import axios, { api } from 'boot/axios'
import { loadStripe } from '@stripe/stripe-js'

// const stripePromise = loadStripe(
//   'pk_test_51MPlr3BEkVZTqnMriC79cnxE25S3mGd0233mmiGhX24PjQmEiKdLhdZ9161aIXBKboI9GoOm8fmf4Rf3ClYRIRpU009QkhzrPT'
// )
// // const cardElement = ref(null)
// const stripe = ref(null)
const props = defineProps({
  /**
   * @summary Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

// const cardElement = ref(null)
// let card = null



// onMounted(() => {
//   setupStripeElements()
// })

// const setupStripeElements = async () => {
//   const stripe = await stripePromise
//   const elements = stripe.elements()
//   card = elements.create('card')
//   card.mount(cardElement.value)
// }

// const submitPayment = async () => {
//   const stripe = await stripePromise
//   const { error, paymentMethod } = await stripe.createPaymentMethod({
//     type: 'card',
//     card,
//   })

//   if (error) {
//     console.error(error)
//   } else {
//     const payload = {
//       paymentMethodId: paymentMethod.id,
//     }

//     // Envie o paymentMethod para o seu servidor para salvar o pagamento
//     savePayment(payload)
//   }
// }

// const savePayment = (paymentMethod) => {
//   console.log(paymentMethod)
//   api.post('http://localhost:3000/api/salvar-pagamento', { paymentMethod })
//     .then((response) => {
//       console.log('Pagamento salvo com sucesso!')
//     })
//     .catch((error) => {
//       console.error('Erro ao salvar o pagamento:', error)
//     })
// }
</script>

<style scoped lang="sass">

.grid-pagamento
  display: grid
  grid-template-columns: minmax(5rem, 6.5rem) 1fr
  gap: .75rem
</style>
