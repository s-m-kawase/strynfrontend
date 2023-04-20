<template>
  <HeaderMobileBusca  v-model:searchTerm="searchTerm" />
  <q-page-container>
    <SelecaoCategoria @openModalCategoriaBusca="handleModalCategoriaBusca" />
    <NaoEncontrado v-if="false" icon="
  'icon-circle-delete-cross'"  />
  </q-page-container>
  <FooterMobile @openModalSacola="modalSacola.open()" />
</template>

<script setup>
import { ref, onMounted, provide, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import SelecaoCategoria from 'src/components/Busca/SelecaoCategoria.vue'
import HeaderMobileBusca from 'src/components/Busca/HeaderMobileBusca.vue'
import NaoEncontrado from 'src/components/NaoEncontrado/NaoEncontrado.vue'

const { getCategorias, getProdutos } = useHomeClienteStore()
const { categorias, produtos } = storeToRefs(useHomeClienteStore())

provide('categorias', categorias)
provide('produtos', produtos)

const { modalCategoriaBusca } = inject('modalCategoriaBusca')

const { modalSacola } = inject('modalSacola')

function handleModalCategoriaBusca(tipo, categoria) {
  modalCategoriaBusca.setState({
    ...modalCategoriaBusca.state,
    data: { tipo, produtos: produtos.value, categoria },
  })
  modalCategoriaBusca.open()
}



const searchTerm = ref('')

onMounted(async () => {
  await getCategorias()
  await getProdutos()
})
</script>
