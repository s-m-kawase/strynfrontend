<template>

  <HeaderMobileBusca />
  <SelecaoCategoria @openModalCategoriaBusca="handleModalCategoriaBusca" />
  <NaoEncontrado v-if="false"/>
  
  <FooterMobile />
</template>

<script setup>
import { ref, onMounted, provide, inject} from 'vue'
import { storeToRefs } from 'pinia'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store';
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import SelecaoCategoria from 'src/components/Busca/SelecaoCategoria.vue';
import HeaderMobileBusca from 'src/components/Busca/HeaderMobileBusca.vue'
import NaoEncontrado from 'src/components/Busca/NaoEncontrado.vue'
const {getCategorias} = useHomeClienteStore()
const { categorias } = storeToRefs(useHomeClienteStore())

provide('categorias', categorias)

const { modalCategoriaBusca } = inject('modalCategoriaBusca')

function handleModalCategoriaBusca() {
  modalCategoriaBusca.open();

}


onMounted(async () => {
  await getCategorias()
})



</script>
