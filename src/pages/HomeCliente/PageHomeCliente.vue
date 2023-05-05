<template>
  <div class="pt-[-160px]">
    <q-header class="mobile-header static">
      <BgHeaderMobile :restaurante="restaurante" />

      <div class="-mt-48 bg-neutral-20">
        <TheIntroducao :restaurante="restaurante" />
        <div class="border-b border-neutral-30 pt-12">
          <OTabs v-model="tab">
            <template v-for="(categoria, index) in categorias" :key="categoria.id">
              <q-tab
                :name="'categoria' + index"
                :label="categoria.nome"
                @click="scrollToSection(`${categoria.id}`)"
                v-if="categoriaComProdutos[index].produtos.length"
              >
              </q-tab>
              
            </template>
          </OTabs>
        </div>
      </div>
    </q-header>
    <section class="produtos">
      <template
        v-for="({ produtos, categoria }, index) in categoriaComProdutos"
        :key="categoria.id"
      >
        <div
          :name="'categoria' + index"
          @click="isModalOpen = true"
          ref="sectionRef"
          :id="categoria.id"
          v-if="produtos.length"
          class="bg-white"
        >
          <div class="titulo-categoria border-b border-neutral-30">
            <h1 class="text-headline-2 text-neutral-100 capitalize">{{ categoria.nome }}</h1>
          </div>
          <template v-for="produto in produtos" 
            :key="produto.id">
            <CardProduto
              :id="produto.id"
              :title="produto.nome"
              :description="produto.descricao"
              :price="produto.preco"
              :image="produto.foto"
              @click:open="handleClickModalProduto"
              v-if="produto.status_venda === true"
              />

          </template>
        </div>
      </template>
    </section>
  </div>

  <FooterMobile @openModalSacola="handleClickModalSacola" />
</template>

<script setup>
import { ref, onMounted, computed, inject } from 'vue'
import { storeToRefs } from 'pinia'
import GLOBAL from 'src/utils/GLOBAL'
import BgHeaderMobile from 'src/pages/HomeCliente/BgHeaderMobile.vue'
import TheIntroducao from 'src/pages/HomeCliente/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OTabs from 'src/components/Tabs/OTabs.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'

import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import { useRestauranteStore } from 'src/stores/restaurante/restaurante.store'

const { modalProduto } = inject('modalProduto')

const {modalSacola} = inject('modalSacola');

const { categorias, categoriaComProdutos } = storeToRefs(useHomeClienteStore())
const { restaurante } = storeToRefs(useRestauranteStore())
const { getProdutos, getCategorias } = useHomeClienteStore()
const { getRestaurante } = useRestauranteStore();


const sectionRef = ref(null)
const tab = ref('categoria0')
const isModalOpen = ref(false)

function handleClickModalProduto(id) {
  modalProduto.open({ id })
}

function handleClickModalSacola() {
  modalSacola.open();
}

function scrollToSection(sectionId) {
  const section = sectionRef.value.filter((el) => el.id === sectionId)[0]
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' })
  }
}

onMounted(async () => {
  await getRestaurante();
  await getProdutos()
  await getCategorias()
  console.log('montou')
  // await getItemProduto()

  console.log(categoriaComProdutos.value)
})

const removeEventsWrapper = ref(false)

const enableDragScroll = GLOBAL.enableDragScroll(removeEventsWrapper)
</script>

<style lang="sass" scoped>
.titulo-categoria
  padding: 1rem 1.25rem
</style>
