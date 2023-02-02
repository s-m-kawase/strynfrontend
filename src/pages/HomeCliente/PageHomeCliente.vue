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
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/HeaderMobile.vue'
import TheIntroducao from 'src/components/VisaoCliente/HomeVisaoCliente/TheIntroducao/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto/CardProduto.vue'

const tab = ref('mais_vendidos')
const produtos = [
  {
    id: 0,
    nome_produto: 'Fettucine ao molho a bolonesa!',
    descricao_produto:
      'Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual.',
    preco: {
      preco_antigo: 2.0,
      preco_novo: 5.0,
    },
  },
  {
    id: 1,
    nome_produto: 'Fettucine ao molho a bolonesa!',
    descricao_produto:
      'Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual.',
    preco: {
      preco_antigo: 2.0,
      preco_novo: 5.0,
    },
  },
]
</script>
