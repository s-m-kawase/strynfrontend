<template>
  <div>
    <div class="fixed top-0">
      <HeaderMobile />
      <div class="-mt-32">
        <TheIntroducao />
        <CardProduto />
      </div>
    </div>
  </div>
</template>

<script setup>
import HeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/HeaderMobile.vue'
import TheIntroducao from 'src/components/VisaoCliente/HomeVisaoCliente/TheIntroducao/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto/CardProduto.vue'
</script>
