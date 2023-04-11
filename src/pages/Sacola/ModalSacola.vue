<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    ref="dialogRef"
    :seamless="true"
  >
    <q-layout view="hHh lpr lFf" class="bg-white w-full h-screen">
      <HeaderMobile title="Sacola" />
      <PageResumoDeItens />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import PageResumoDeItens from 'src/pages/Sacola/PageResumoDeItens.vue'
const dialogRef = ref(Element)

defineExpose({
  dialogRef,
})
</script>
