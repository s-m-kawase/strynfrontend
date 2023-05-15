<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" class="bg-white w-full h-screen lg:max-w-[350px] lg:mx-auto">
      <HeaderMobile :title="currentProduct?.nome" @click:close="close()" />

      <div class="pt-64">
        <div class="h-[240px] relative bg-foto">
          <q-img
            :no-spinner="true"
            class="rounded-0 w-full h-full object-cover"
            :src="currentProduct?.foto ? currentProduct?.foto : imgPlaceholder"
          />
        </div>
        <div class="produtoInfo">
          <h4 class="pdt-title text-title-6 text-neutral-100">
            {{ currentProduct?.nome }}
          </h4>
          <p class="text-paragraph-3 text-neutral-75 font-thin">
            {{ currentProduct?.descricao }}
          </p>
          <span class="text-paragraph-3 text-neutral-100 font-medium">
            Serve {{ currentProduct?.tamanho_fome }}</span
          >
          <div class="price flex gap-12 items-end">
            <p class="inline text-primary-pure">
              R$
              <span>{{
                currentProduct?.preco && FMoney(currentProduct.preco)
              }}</span>
            </p>
            <!-- <p v-if="discount" class="inline text-paragraph-3 line-through">
              R$ <span>{{ FMoney(discount) }}</span>
            </p> -->
          </div>

          <div class="time border border-neutral-30 rounded-md">
            <div>
              <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
              <p class="text-neutral-80 text-paragraph-3">15 a 20 minutos</p>
            </div>

            <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
          </div>
        </div>
        <!-- <div id="card-element" ref="cardElement"></div> -->
        <!-- <div class="product">
        <img src="https://i.imgur.com/EHyR2nP.png" alt="The cover of Stubborn Attachments" />
        <div class="description">
          <h3>Stubborn Attachments</h3>
          <h5>$20.00</h5>
        </div>
      </div> -->
        <q-form ref="form" @submit.prevent="enviarParaSacola">
          <ListaComplementos
            v-for="grupo_complemento in currentProduct?.grupo_complemento_read"
            :key="grupo_complemento.id"
            :grupo_complemento="grupo_complemento"
            :form="form"
            @update:model-value="({qnt, complemento_read_ID}) => handleClickComplemento({qnt, complemento_read_ID}, grupo_complemento.id)"
          />

          <div class="mx-20 my-24">
            <o-input
              label="Alguma observação?"
              size="lg"
              type="textarea"
              name="descricao_prato"
              placeholder="Ex: tirar cebola, maionese à parte etc"
              counter
              maxlength="140"
              :model-value="observacao"
            ></o-input>
          </div>

          <div class="pt-64 ">
            <q-footer bordered class="bg-white text-primary px-20 pb-20 lg:max-w-[350px] lg:mx-auto">
              <div class="btn-container flex gap-8 py-8">
                <InputNumberClienteProduto
                  @update:model-value="updateQuantityProduct"
                  :model-value="quantityProduct"
                />
                <OButton
                  primary
                  type="submit"
                  align="between"
                  class="flex-1 h-40 p-12"
                >
                  <p class="text-paragraph-3">Adicionar</p>
                  <p class="text-paragraph-3">
                    <span class="text-paragraph-4 mr-8 text-neutral-30"
                      >R$</span
                    >
                    {{ FMoney(finalProductPrice) }}
                  </p>
                </OButton>
              </div>
            </q-footer>
          </div>
        </q-form>

      </div>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref, computed, onMounted} from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import GLOBAL from 'src/utils/GLOBAL'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { storeToRefs } from 'pinia'
import ListaComplementos from 'src/components/VisaoCliente/ListaComplementos.vue'
import OInput from 'src/components/Input/OInput.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
import InputNumberClienteProduto from 'src/components/Input/InputNumberClienteProduto.vue'
import OButton from 'src/components/Button/OButton.vue'
import useStripePayment from 'composables/useStripePayment'
import { useSacolaStore } from 'stores/sacola/sacola.store'

const {sacola} = storeToRefs(useSacolaStore())


const emit = defineEmits(['click:close', 'update:model-value'])

const { produtos } = storeToRefs(useCardapioStore())
const { getProdutos } = useCardapioStore()
const { cardElement, setupStripeElements, createPaymentMethod } = useStripePayment()

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const { FMoney } = GLOBAL



const currentProduct = ref({
  nome: '',
  foto: '',
  descricao: '',
  tamanho_fome: '',
  preco: 0,
  grupo_complemento_read: [],
  model: {
    qnt: 0,
  },
})

const form = ref(null)
const observacao = ref('')
const quantityProduct = ref(1)

const finalProductPrice = computed(() => {
  if (quantityProduct.value === 0) return currentProduct.value.preco
  return Number(currentProduct.value.preco * quantityProduct.value)
})

function updateQuantityProduct(value) {
  quantityProduct.value = value
}

const getCurrentProduct = (id) =>
  produtos.value.find((produto) => Number(produto.id) === Number(id))

const getProduto = async (id) => {
  if (produtos.value.length) {
    const current = getCurrentProduct(id)
    current && (currentProduct.value = current)
  } else {
    await getProdutos()
    const current = getCurrentProduct(id)
    current && (currentProduct.value = current)
  }
}


function handleClickComplemento({qnt, complemento_read_ID}, grupoID){


  currentProduct.value.grupo_complemento_read = currentProduct.value.grupo_complemento_read
    .map(grupo => {
      if(grupo.id === grupoID){

        grupo.complemento_read.forEach(complemento => {
           if(complemento.id === complemento_read_ID){
            complemento.qnt = qnt
           }
        })

      }

      return grupo

    })

}

function enviarParaSacola() {

  const produto = {
    price_data:{
      currency: 'brl',
      product_data: {
        name: currentProduct.value.nome,
        image: currentProduct.value.foto,
      },
      unit_amount: finalProductPrice.value,
    },
    quantity: quantityProduct.value,

  }
  sacola.value.push(produto)

  emit('update:model-value', produto)
  emit('click:close')
}



// async function submitPayment() {
//   const { error, paymentMethod } = await createPaymentMethod()

//   if (error) {
//     console.error('Erro ao criar o método de pagamento:', error)
//   } else {
//     console.log('Método de pagamento criado:', paymentMethod)
//     // Envie o token do pagamento para o seu servidor e processe o pagamento
//   }
// }
function submitAForm(){
  fetch("http://localhost:3000/create-checkout-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: [
        { id: 1, quantity: 3 },
        { id: 2, quantity: 1 },
      ],
    }),
  })
  .then((res) => res.json())
    .then((data) => {
      console.log(data)
      // Redirecionar para a página de checkout do Stripe
      window.location.href = data.url;
    })
  .catch(err => {
    console.log(err)
  })
}



onMounted(() => {
  getProduto(props.state.id)
  setupStripeElements()

})


</script>

<style lang="sass" scoped>
.counter-wrapper
  position: relative !important
.produtoInfo
  display: flex
  flex-direction: column
  gap: .75rem
  padding: 1.25rem

.time
  display: flex
  justify-content: space-between
  align-items: center
  padding: .75rem

.list-header
  padding: .75rem 1.25rem
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: center

.tag
  padding: .25rem .5rem

.q-radio__label
  margin-left: 0

q-item
  padding: 7px

.q-img__image
  border-radius: 0

.item-wrapper
  display: flex
  align-items: center
  padding: .625rem 1.25rem

.buyBtn
  padding: .75rem

.absBtn
  transform: translate(0, -50%)

.bg-foto
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))
</style>

