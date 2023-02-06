<template>
  <div>
    <div class="fixed top-0 w-full">
      <HeaderMobile />
    </div>
    <div class="-mt-32 bg-neutral-20">
      <TheIntroducao />
      <div class="border-b border-neutral-30 pt-12">
        <q-tabs
          v-model="tab"
          class="text-neutral-75 dark:text-white/90 h-40 text-paragraph-1 max-w-full"
          inline-label
          outside-arrows
          mobile-arrows
          dense
          active-color="primary-pure"
        >
          <q-tab name="mais_vendidos" label="Mais vendidos"></q-tab>
          <q-tab name="carnes" label="Carnes"></q-tab>
          <q-tab name="pizzas" label="Pizzas"></q-tab>
          <q-tab name="frango" label="Frango"></q-tab>
          <q-tab name="caldos" label="Caldos"></q-tab>
          <q-tab name="outros" label="Outros"></q-tab>
        </q-tabs>
      </div>
    </div>
    <div class="flex flex-col">
      <router-link
        v-for="produto in produtos"
        :key="produto.id"
        :to="`/produto/${produto.id}`"
      >
        <CardProduto :produto="produto" />
      </router-link>
    </div>
  </div>
  <FooterMobile />
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/HeaderMobile.vue'
import TheIntroducao from 'src/components/VisaoCliente/HomeVisaoCliente/TheIntroducao/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto/CardProduto.vue'
import FooterMobile from 'src/components/FooterMobile/FooterMobile.vue'
import SacolaLabel from 'src/components/SacolaLabel/SacolaLabel.vue'

const tab = ref('mais_vendidos')
const menuTab = ref('home')
const produtos = [
  {
    id: 0,
    nome_produto: 'Fettucine ao molho a bolonesa!',
    descricao_produto:
      'Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual.',
    preco: {
      preco_antigo: '32,90',
      preco_novo: '49,90',
    },
  },
  {
    id: 1,
    nome_produto: 'Estrogonoff de frango com arroz e batata a dorê!',
    descricao_produto:
      'Estrogonoff de peito de frango com arroz branco e batata a dorê! Foto Ilustrativa - Prato Individual.',
    preco: {
      preco_antigo: '39,90',
      preco_novo: '58,90',
    },
  },
  {
    id: 2,
    nome_produto: 'Pernil desfiado com purê e arroz!',
    descricao_produto:
      'Pernil lentamente assado e desfiado com purê de batata inglesa e arroz branco fresquinho!',
    preco: {
      preco_antigo: '39,90',
      preco_novo: '58,90',
    },
  },
  {
    id: 3,
    nome_produto: 'Pernil desfiado com purê e arroz!',
    descricao_produto:
      'Pernil lentamente assado e desfiado com purê de batata inglesa e arroz branco fresquinho!',
    preco: {
      preco_antigo: '39,90',
      preco_novo: '58,90',
    },
  },
]
</script>

<style lang="sass">

.menu-item:hover
  q-icon
  --color1: #376bfb

.menu-item:active
  q-icon
  --color1: #376bfb


</style>
