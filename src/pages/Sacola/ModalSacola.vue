<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    ref="dialogRef"
    :seamless="true"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full h-screen"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Sacola" :showButton="true" />
      <PageResumoDeItens />
      <PageSelecioneMesa v-if="false" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import PageResumoDeItens from 'src/pages/Sacola/PageResumoDeItens.vue'
import PageSelecioneMesa from './PageSelecioneMesa.vue'
const dialogRef = ref(Element)

defineExpose({
  dialogRef,
})
</script>
