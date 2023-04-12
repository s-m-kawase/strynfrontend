<template>
  <div class="pt-[-160px]">
    <q-header class="mobile-header static">
      <BgHeaderMobile :restaurante="restaurante" />

      <div class="-mt-48 bg-neutral-20">
        <TheIntroducao :restaurante="restaurante" />
        <div class="border-b border-neutral-30 pt-12">
          <OTabs v-model="tab">
            <q-tab
              v-for="(categoria, index) in categorias"
              :key="categoria.id"
              :name="'categoria' + index"
              :label="categoria.nome"
            >
            </q-tab>
          </OTabs>
        </div>
      </div>
      <q-tab-panels v-model="tab" animated swipeable clickable>
        <q-tab-panel
          v-for="({ produtos, categoria }, index) in categoriaComProdutos"
          :key="categoria.id"
          :name="'categoria' + index"
          @click="isModalOpen = true"
        >
          <div>
            <template v-for="produto in produtos" :key="produto.id">
              <CardProduto
                :id="produto.id"
                :title="produto.nome"
                :description="produto.descricao"
                :price="produto.preco"
                :image="produto.foto"
                @click:open="handleClickModalProduto"
              />
            </template>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </q-header>
    <q-tab-panels v-model="tab" animated>
      <div
        v-for="({ produtos, categoria }, index) in categoriaComProdutos"
        :key="categoria.id"
      >
        <q-tab-panel :name="'categoria' + index">
          <div class="flex flex-col gap-8">
            <template v-for="produto in produtos" :key="produto.id">
              <CardProduto
                :id="produto.id"
                :title="produto.nome"
                :description="produto.descricao"
                :price="produto.preco"
                :image="produto.foto"
                :grupo_complemento="produto.grupo_complemento_read"
                @click:open="handleClickModalProduto"
              />
            </template>
          </div>
        </q-tab-panel>
      </div>
    </q-tab-panels>
  </div>
  <FooterMobile @openModalSacola="handleClickModalSacola" />

  <ModalProduto
    :idAtivo="idAtivo"
    ref="modalProduto"
    @submit:close="handleSubmitForm"
  />

  <ModalSacola ref="modalSacola" />
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import GLOBAL from 'src/utils/GLOBAL'
import BgHeaderMobile from 'src/pages/HomeCliente/BgHeaderMobile.vue'
import TheIntroducao from 'src/pages/HomeCliente/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OTabs from 'src/components/Tabs/OTabs.vue'

import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { useRestauranteStore } from 'src/stores/restaurante/restaurante.store'

import ModalProduto from 'src/components/Modal/ModalProduto.vue'
import ModalSacola from 'src/pages/Sacola/ModalSacola.vue'

const { categorias, produtos, categoriaComProdutos } = storeToRefs(
  useCardapioStore()
)

const { restaurante } = storeToRefs(useRestauranteStore())
const { getProdutos, getCategorias, getItemProduto } = useCardapioStore()

const idAtivo = ref()
const modalProduto = ref(Element)
const modalSacola = ref(Element)
const tab = ref('categoria0')
const isModalOpen = ref(false)

// function handleOpenModal() {
//   console.log('handleOpenModal')
//   modalProduto.value.dialogRef.show()
// }

function handleClickModalProduto(id) {
  idAtivo.value = id
  console.log(modalProduto.value, 'MODAL PRODUTO')
  modalProduto.value.dialogRef.show()
}

function handleClickModalSacola() {
  console.log(modalSacola)
  modalSacola.value.dialogRef.show()
}

function handleSubmitForm() {
  modalProduto.value.dialogRef.hide()
}

onMounted(async () => {
  await getProdutos()
  await getCategorias()
  await getItemProduto()

  console.log(categoriaComProdutos.value)
})

const removeEventsWrapper = ref(false)

const enableDragScroll = GLOBAL.enableDragScroll(removeEventsWrapper)
</script>

<style lang="sass"></style>
