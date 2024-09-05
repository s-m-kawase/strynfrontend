<template>
  <div class="card-detalhes-pedido-content-item">
    <div class="col-1 flex items-center flex-nowrap">
      <q-img
        :src="setFoto(foto_produto)"
        class="rounded-md object-cover w-64 h-56 flex-shrink-0 mr-8"
      ></q-img>
      <p class="text-paragraph-8 text-neutral-100">{{quantidade_produto}}x {{ titulo_produto }}</p>
    </div>
    <div class="col-2">
      <span class="text-paragraph-4 text-neutral-70 inline-block mr-2">
        R$</span
      >
      {{ FMoney(valor_produto) }}
    </div>
  </div>
</template>

<script setup>
import GLOBAL from 'src/utils/GLOBAL';
import imgPlaceholder from 'src/assets/img/placeholder.png'
const { FMoney } = GLOBAL


const props = defineProps({
  num_pedido: {
    type: String,
    default: '000000',
  },
  titulo_produto: {
    type: String,
  },
  valor_produto: {
    type: Number,
  },
  quantidade_produto: {
    type: Number,
  },
  foto_produto: {
    type: String,
  },
})


const setFoto = (imgPath) => {
  const urlBackend = process.env.API_URL.replace('/api/', '')
  if (imgPath) {
    return process.env.DEV ? `${urlBackend}${imgPath}` : imgPath
  } else {
    return imgPlaceholder
  }
}
</script>

<style lang="sass" scoped>
.card-detalhes-pedido-content-item
  display: grid
  grid-template-columns: 1fr auto
  gap: .875rem
  align-items: center
  margin-top: .75rem
  &:first-child
    margin-top: 0
</style>
