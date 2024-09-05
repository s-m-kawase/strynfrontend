<template>
  <HeaderMobile title="Pedido realizado!" :showButton="false" />
  <q-page-container>
    <q-page :padding="false">
      <div class="mt-12">
        <p>Pagamento feito com sucesso!</p>
      </div>
    </q-page>
  </q-page-container>
  <FooterMobile />
</template>

<script setup>
import { ref, inject } from 'vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
</script>
