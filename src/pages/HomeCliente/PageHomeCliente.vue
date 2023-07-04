<template>
  <q-pull-to-refresh @refresh="refresh">
    <q-header
      v-if="!isLoading"
      reveal
      class="mobile-header bg-neutral-10 lg:max-w-[350px] lg:mx-auto"
    >

      <BgHeaderMobile :capa="restauranteAtual?.baner" />

      <div class="-mt-48">
        <TheIntroducao :restaurante="restauranteAtual" :loading="!isLoading" />
      </div>
    </q-header>

    <q-header
      v-else
      reveal
      class="mobile-header bg-neutral-10 lg:max-w-[350px] lg:mx-auto"
    >
      <q-skeleton class="h-160" />

      <div class="-mt-48">
        <div class="px-20">
          <div class="flex items-end gap-12 flex-nowrap">
            <q-skeleton
              width="96px"
              height="96px"
              class="rounded-md flex-shrink-0 opacity-100 bg-[#dadbdc]"
            />
            <q-skeleton width="100%" height="22px" />
          </div>
          <div class="py-12">
            <q-skeleton width="100%" height="54px" />
          </div>
        </div>
      </div>
    </q-header>

    <q-page-container class="mt-40">
      <q-page>
        <q-page-sticky
          position="top"
          expand
          class="bg-neutral-10 border-b border-neutral-30 h-40 lg:max-w-[350px] lg:mx-auto"
        >
          <OTabs v-model="tab" class="w-full" v-if="!isLoading">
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
        <section class="produtos" v-if="!isLoading">
          <template
            v-for="({ produtos, categoria }, index) in categoriaComProdutos"
            :key="categoria.categoria_read.id"
          >
            <div
              :name="'categoria' + index"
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
                  v-if="produto.status_venda === true"
                  :id="produto.id"
                  :title="produto.nome"
                  :description="produto.descricao"
                  :price="produto.preco"
                  :image="produto.foto"
                  @click:open="handleClickModalProduto"
                />
              </template>
            </div>
          </template>
        </section>
        <section class="produtos" v-else>
          <div
            class="flex items-center gap-12 flex-nowrap justify-between p-20"
            v-for="n in getRandomInt(1,3)"
            :key="n"
          >
            <div class="w-full">
              <q-skeleton
                :width="getRandomInt(60, 100) + '%'"
                height="24px"
                square
              />
              <q-skeleton width="100%" height="12px" class="mt-12" square />
              <q-skeleton
                :width="getRandomInt(20, 80) + '%'"
                height="12px"
                class="mt-6"
                square
              />
            </div>
            <q-skeleton width="96px" height="80px" />
          </div>
        </section>
      </q-page>
    </q-page-container>
  </q-pull-to-refresh>
</template>

<script setup>
import { ref, onMounted, inject, provide } from 'vue'
import { storeToRefs } from 'pinia'
import GLOBAL from 'src/utils/GLOBAL'
import BgHeaderMobile from 'src/pages/HomeCliente/BgHeaderMobile.vue'
import TheIntroducao from 'src/pages/HomeCliente/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import OTabs from 'src/components/Tabs/OTabs.vue'
import { useHomeClienteStore } from 'src/stores/homeCliente/homeCliente.store'
import { useCategoriasStore } from 'src/stores/categorias/categorias.store'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import {useRouter, useRoute} from 'vue-router'
import useUrlParams from 'composables/useUrlParams'

const {getSearchParam} =  useUrlParams()



const { modalProduto } = inject('modalProduto')

const { getCategorias } = useCategoriasStore()
const { getProdutos, getCardapio } = useHomeClienteStore()
const { restaurante } = storeToRefs(useRestauranteStore())
const { categoriaComProdutos, ultimoCardapio, isLoading, idCardapio, idRestaurante, restauranteAtual } = storeToRefs(
  useHomeClienteStore()
)

const props = defineProps({
  cardapio: {type:Number, required:true},
  restaurante: {type:Number, required:true},
  mesa: {type:Number, required:true},
})

const { getRandomInt } = GLOBAL

const sectionRef = ref(null)
const tab = ref('categoria0')

async function handleClickModalProduto(id) {
  if (!id) return
  await modalProduto.open({ id })
}

function scrollToSection(sectionId) {
  const section = sectionRef.value.filter((el) => el.id === sectionId)[0]
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }
}

provide('ultimoCardapio', ultimoCardapio.value)


function refresh(done) {
  setTimeout( () => {
    requests()
    done()
  }, 1000)
}
async function requests() {
  await getCategorias(props.restaurante)
  await getCardapio(props.cardapio, props.restaurante)
  await getProdutos()
} 

onMounted(async () => {
 await  requests()

})

const removeEventsWrapper = ref(false)

const enableDragScroll = GLOBAL.enableDragScroll(removeEventsWrapper)


// // Executa a função getCardapio toda vez que entrar na rota
// router.beforeResolve(async (to, from, next) => {
//   console.log('entrou na rota', to, from)
//   await getCardapio(idCardapio, idRestaurante)
//   await getCategorias(idRestaurante)

//   next()
// })
</script>

<style lang="sass" scoped>
.titulo-categoria
  padding: 1rem 1.25rem
</style>
