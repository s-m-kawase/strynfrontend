<template>
  <div class="pt-[-160px]">
    <div class="w-full">
      <BgHeaderMobile />
    </div>
    <div class="-mt-48 bg-neutral-20">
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
      <!-- <router-link
        v-for="produto in produtos"
        :key="produto.id"
        :to="`/produto/${produto.id}`"
      > -->
      <CardProduto
        v-for="n in 2"
        :key="n"
        :id="n"
        title="Fettucine ao molho a bolonesa!"
        description="Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual."
        :price="2300.9"
        :discount="3000.0"
        image="https://images.unsplash.com/photo-1607546965882-e025ff0edc61?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8M3x8bWFjYXJyJUMzJUEzb3xlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60"
      />
      <!-- </router-link> -->
    </div>
  </div>
  <FooterMobile />
</template>

<script setup>
import { ref } from 'vue'
import BgHeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/BgHeaderMobile.vue'
import TheIntroducao from 'src/components/VisaoCliente/HomeVisaoCliente/TheIntroducao/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto/CardProduto.vue'
import FooterMobile from 'src/components/FooterMobile/FooterMobile.vue'

const tab = ref('mais_vendidos')
const menuTab = ref('home')
</script>

<style lang="sass">
.menu-item:hover
  q-icon
  --color1: #376bfb

.menu-item:active
  q-icon
  --color1: #376bfb
</style>
