<template>
  <div class="flex flex-col h-screen w-screen justify-center items-center">
    <h1 class="text-neutral-100 text-title-2">QR Code da sua loja</h1>
    <div
      id="qr-code"
      class="w-[300px] h-[300px] border border-neutral-30 rounded-generic mt-40"
    ></div>
    <div class="flex flex-col mt-32 gap-16 w-[300px]">
      <q-item
        clickable
        class="flex-col min-h-[100px] items-center text-neutral-80 rounded-md"
        @click="copy"

      >
        <p class="text-paragraph-1">Copiar Link</p>
        <span class="text-headline-4" >
          {{ link }}
        </span>
      </q-item>
    </div>
  </div>
  {{ ultimoCardapio }}
  
</template>

<script setup>
import QrCreator from 'qr-creator'
import { ref, computed , onMounted} from 'vue'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'
import { encode } from 'utils/crypto'
import { copyToClipboard } from 'quasar'
import { NotifySucess } from 'boot/Notify'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'
import {useRestauranteStore} from 'stores/restaurante/restaurante.store'
import { storeToRefs } from 'pinia'

const {getCardapios} = useCardapioStore()
const {ultimoCardapio} = storeToRefs(useCardapioStore());
const {setLinkRestaurante} = useRestauranteStore()

const base = window.location.origin

const link = computed(() => {
  const restaurante = encode(ultimoCardapio.value?.restaurante)
  const cardapio = encode(ultimoCardapio.value?.id)
  return `${base}/cliente/${cardapio}/${restaurante}/cardapio`
})

function copy() {
  copyToClipboard(link.value)
  NotifySucess('link copiado')
}

async function activate() {
  document.querySelector('#qr-code').innerHTML = ''
  QrCreator.render(
    {
      text: link.value,
      radius: 0.5, // 0.0 to 0.5
      ecLevel: 'H', // L, M, Q, H
      fill: '#536DFE', // foreground color
      background: null, // color or null for transparent
      size: 300, // in pixels
    },
    document.querySelector('#qr-code')
  )
}

async function definirLink(){
  const restaurante = encode(ultimoCardapio.value?.restaurante)
  const cardapio = encode(ultimoCardapio.value?.id)
  console.log(base)
  const linkBackend = `${base}/cliente/${cardapio}/${restaurante}`
  await setLinkRestaurante(linkBackend)
}
onMounted (async () => {
  await getCardapios()
  await activate()
  await definirLink()
  
})
</script>

<style lang="scss" scoped></style>
