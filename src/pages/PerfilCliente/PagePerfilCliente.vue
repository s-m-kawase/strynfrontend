<template>
<HeaderMobile title="Perfil" :showButton="false"/>
  <q-page-container>
    <q-page :padding="false"> 
      asdasdasdasdasdsd
    </q-page>
  </q-page-container>
  <FooterMobile @openModalSacola="modalSacola.open()" />
</template>

<script setup>
import { ref, inject } from 'vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'

const { modalSacola } = inject('modalSacola')


const tab = ref('historico')

</script>
