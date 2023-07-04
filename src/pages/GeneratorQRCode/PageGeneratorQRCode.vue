<template>
  <div class="flex flex-col h-screen w-screen justify-center items-center">
    <h1 class="text-neutral-100 text-title-2">Gere aqui seu QR Code</h1>
    <div
      id="qr-code"
      class="w-[300px] h-[300px] border border-neutral-30 rounded-generic mt-40"
    ></div>
    <div class="flex flex-col mt-32 gap-16 max-w-[300px] w-full">
      <p v-if="mesa_input.length">{{ link }}</p>
      <OInput label="Digite o número da mesa" size="lg" v-model="mesa_input"></OInput>
      <OButton :disable="!mesa_input.length" size="lg" @click="onClick" icon-right="qr_code_2" primary class="w-full">
        Gerar Link</OButton
      >
    </div>
  </div>
</template>

<script setup>
import QrCreator from 'qr-creator'
import { ref, computed } from 'vue'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'
import { useMesaStore } from 'stores/useMesa.store'

const { decodeMesa } = useMesaStore()

const mesa_input = ref('')
const qrCodeContainer =  document.querySelector('#qr-code');

const link = computed(() => {
  const base = window.location.origin
  const restaurante = 7
  const cardapio = 5
  const mesa = decodeMesa(mesa_input.value)
  return `${base}/cliente/${restaurante}/${cardapio}/${mesa}/cardapio`
})

function onClick() {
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
</script>

<style lang="scss" scoped></style>
