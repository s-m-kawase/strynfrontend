<template>
  <div class="pt-[-160px]">
    <div class="w-full">
      <BgHeaderMobile />
    </div>
    <div class="-mt-48 bg-neutral-20">
      <TheIntroducao />
      <div class="border-b border-neutral-30 pt-12">
        <OTabs v-model="tab">
          <q-tab
            v-for="(categoria, index) in categorias"
            :key="categoria.id"
            :name="'categoria' + index"
            :label="categoria.nome"
            class="capitalize"
          ></q-tab>
        </OTabs>
      </div>
    </div>
    <div class="flex flex-col">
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
                @click:open="handleClick"
              />
            </template>
          </div>
        </q-tab-panel>
      </q-tab-panels>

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
                  @click:open="handleClick"
                />
              </template>
            </div>
          </q-tab-panel>
        </div>
      </q-tab-panels>

      <!-- </router-link> -->
    </div>
  </div>

  <ModalProduto
    :idAtivo="idAtivo"
    ref="modalProduto"
    @submit:close="handleSubmitForm"
  />

  <FooterMobile />
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import BgHeaderMobile from 'src/pages/HomeCliente/BgHeaderMobile.vue'
import TheIntroducao from 'src/pages/HomeCliente/TheIntroducao.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OTabs from 'src/components/Tabs/OTabs.vue'

import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { storeToRefs } from 'pinia'
import GLOBAL from 'src/utils/GLOBAL'
import ModalProduto from 'src/components/Modal/ModalProduto.vue'

const idAtivo = ref()

function handleClick(id) {
  idAtivo.value = id
  console.log(modalProduto.value)
  modalProduto.value.dialogRef.show()
}

function handleSubmitForm() {
  modalProduto.value.dialogRef.hide()
}

const pontoDaCarne = ref('aoPonto')

const modalProduto = ref(Element)

const { FMoney } = GLOBAL

function handleOpenModal() {
  console.log('handleOpenModal')
  modalProduto.value.dialogRef.show()
}

const tab = ref('categoria0')
const menuTab = ref('home')

const isModalOpen = ref(false)

const { categorias, produtos, categoriaComProdutos } = storeToRefs(
  useCardapioStore()
)
const { getProdutos, getCategorias, getItemProduto } = useCardapioStore()

onMounted(async () => {
  await getProdutos()
  await getCategorias()
  await getItemProduto()
})

const removeEventsWrapper = ref(false)

const enableDragScroll = GLOBAL.enableDragScroll(removeEventsWrapper)

// const p = [
//     {
//         "id": 3,
//         "nome": "Pizza Strogonoff de Frango",
//         "descricao": "Pizza Strogonoff de Frango",
//         "preco": "28.00",
//         "status_venda": false,
//         "tamanho_fome": "3 pessoas",
//         "foto": null,
//     },
// ]
</script>

<style lang="sass"></style>
