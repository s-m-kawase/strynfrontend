<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full "
      style="background-color: #f8f9fa"
    >
      <HeaderMobile
        :title="state.data.categoria?.nome"
        @click:close="close()"
      />
      <q-page-container>
    
        <section v-if="state.data.tipo === '1'">
          <q-list bordered class="px-20 pb-20 pt-[84px] mt-12 bg-white">
            <p class="text-neutral-100 text-title-6 mb-6">Refrigerantes</p>

            <div
              class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
            >
              <ProductItemLandscape
                v-for="n in 10"
                :key="n"
                :id="n"
                title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
                :price="2300.9"
                :discount="3000.0"
                amount="1L"
                :image="coca"
                :class="slide"
                notification="Teste"
                @click:add="handleClick"
                @click="$NotifySucess('Item adicionado com sucesso!')"
              />
            </div>
          </q-list>
          <q-list bordered class="p-20 mt-12 bg-white">
            <p class="text-neutral-100 text-title-6 mb-6">Refrigerantes</p>

            <div
              class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
            >
              <ProductItemLandscape
                v-for="n in 10"
                :key="n"
                :id="n"
                title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
                :price="2300.9"
                :discount="3000.0"
                amount="1L"
                :image="coca"
                :class="slide"
                notification="Teste"
                @click:add="handleClick"
                @click="$NotifySucess('Item adicionado com sucesso!')"
              />
            </div>
          </q-list>
          <q-list bordered class="p-20 mt-12 bg-white">
            <p class="text-neutral-100 text-title-6 mb-6">Refrigerantes</p>

            <div
              class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
            >
              <ProductItemLandscape
                v-for="n in 10"
                :key="n"
                :id="n"
                title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
                :price="2300.9"
                :discount="3000.0"
                amount="1L"
                :image="coca"
                :class="slide"
                notification="Teste"
                @click:add="handleClick"
                @click="$NotifySucess('Item adicionado com sucesso!')"
              />
            </div>
          </q-list>
        </section>
        <section v-else-if="state.data.tipo === '2'">
          <template
            v-for="produto in state.data.produtos.filter(
              (i) => i.categoria[0] === state.data.categoria.id
            )"
            :key="produto.id"
          >
            <CardProduto
              :id="produto.id"
              :title="produto.nome"
              :description="produto.descricao"
              :price="produto.preco"
              :image="produto.foto"
              @click:open="handleClickModalProduto(produto.id)"
              class="bg-white"
            />
          </template>
        </section>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ProductItemLandscape from 'src/components/Product/ProductItemLandscape.vue'
import CardProduto from 'src/components/VisaoCliente/CardProduto.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'

import coca from 'src/assets/img/coca.png'
import strogonoff from 'src/assets/img/strogonofff.png'

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const { modalProduto } = inject('modalProduto')
const { modalSacola } = inject('modalSacola')

const slide = 'snap-start'

function handleClickModalProduto(id) {
  modalProduto.open({ id })
}

function handleClickModalSacola() {
  modalSacola.open()
}
</script>
