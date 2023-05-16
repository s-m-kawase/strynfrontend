import { ref, onMounted } from 'vue'
import { loadStripe } from '@stripe/stripe-js'
import { stripePublicKey } from '../../config' // Importe sua chave pública do Stripe

export default function useStripePayment() {
  const stripePromise = loadStripe(stripePublicKey)
  const stripe = ref(null)
  const cardElement = ref(null)

  onMounted(() => {
    setupStripeElements()
  })

  async function setupStripeElements() {
    stripe.value = await stripePromise
    const elements = stripe.value?.elements()
    const card = elements?.create('card')
    if (!cardElement.value) return
    card.mount(cardElement.value)

    return card
  }

  async function createPaymentMethod() {
    const { error, paymentMethod } = await stripe.value.createPaymentMethod({
      type: 'card',
      card: setupStripeElements(),
    })

    return { error, paymentMethod }
  }

  onMounted(() => {
    setupStripeElements()
  })

  return {
    cardElement,
    setupStripeElements,
    createPaymentMethod,
  }
}
