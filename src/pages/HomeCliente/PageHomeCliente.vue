<template>
  <q-header
    reveal
    class="mobile-header bg-neutral-10 lg:max-w-[350px] lg:mx-auto"
  >
    <BgHeaderMobile />
    <div class="-mt-48">
      <TheIntroducao :restaurante="restaurante" />
    </div>
  </q-header>
  <q-page-container>
    <q-page>
      <q-page-sticky
        position="top"
        expand
        class="bg-neutral-10 border-b border-neutral-30 h-40 lg:max-w-[350px] lg:mx-auto"
      >
        <OTabs v-model="tab" class="w-full">
          <template
            v-for="(categoria, index) in ultimoCardapio?.ordens"
            :key="categoria.id"
          >
            <q-tab
              :name="'categoria' + index"
              :label="categoria.categoria_read.nome"
              @click="scrollToSection(`${categoria.categoria_read.id}`)"
              v-if="categoriaComProdutos[index].produtos.length"
            >
            </q-tab>
          </template>
        </OTabs>
      </q-page-sticky>
      <div class="mt-40">
        <section class="produtos">
          <template
            v-for="({ produtos, categoria }, index) in categoriaComProdutos"
            :key="categoria.categoria_read.id"
          >
            <div
              :name="'categoria' + index"
              @click="isModalOpen = true"
              ref="sectionRef"
              :id="categoria.categoria_read.id"
              v-if="produtos.length"
              class="bg-white"
            >
              <div class="titulo-categoria border-b border-neutral-30">
                <h1 class="text-headline-2 text-neutral-100 capitalize">
                  {{ categoria.categoria_read.nome }}
                </h1>
              </div>
              <template v-for="produto in produtos" :key="produto.id">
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
    </q-page>
  </q-page-container>

  <FooterMobile @openModalSacola="handleClickModalSacola" />
</template>

<script setup>
import { ref, onMounted, computed, inject, provide } from 'vue'
import { storeToRefs } from 'pinia'
import GLOBAL from 'src/utils/GLOBAL'
import BgHeaderMobile from 'src/pages/HomeCliente/BgHeaderMobile.vue'
import TheIntroducao from 'src/pages/HomeCliente/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OTabs from 'src/components/Tabs/OTabs.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'

import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import { useCategoriasStore } from 'src/stores/categorias/categorias.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'

const { modalProduto } = inject('modalProduto')

const { modalSacola } = inject('modalSacola')

const { categorias, categoriaComProdutos, ultimoCardapio } = storeToRefs(
  useHomeClienteStore()
)
const { getCategorias } = useCategoriasStore()
const { getProdutos, getCardapios } = useHomeClienteStore()
const { getRestaurante } = useRestauranteStore()
const { restaurante } = storeToRefs(useRestauranteStore())

const sectionRef = ref(null)
const tab = ref('categoria0')
const isModalOpen = ref(false)

function handleClickModalProduto(id) {
  modalProduto.open({ id })
}

function handleClickModalSacola() {
  modalSacola.open()
}

function scrollToSection(sectionId) {
  const section = sectionRef.value.filter((el) => el.id === sectionId)[0]
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' })
  }
}

provide('ultimoCardapio', ultimoCardapio.value)

onMounted(async () => {
  await getCardapios()
  await getRestaurante()
  await getProdutos()
  await getCategorias(ultimoCardapio.value.id)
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
