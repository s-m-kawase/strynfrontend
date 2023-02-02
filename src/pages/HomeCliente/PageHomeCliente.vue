<template>
  <div>
    <div class="fixed top-0">
      <HeaderMobile />
      <div class="-mt-32">
        <TheIntroducao />
        <div class="border-b border-neutral-30 mt-16">
          <q-tabs
            v-model="tab"
            class="text-neutral-75 dark:text-white/90 h-40 text-paragraph-1 w-max"
            dense
            mobile-arrows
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
        <div class="border-b border-neutral-30">
          <CardProduto
            v-for="produto in produtos"
            :produto="produto"
            :key="produto.id"
          />
        </div>
      </div>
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
