<template>
  <div class="bg-white">
    <HeaderMobile />
    <div class="img">
      <q-img class="rounded-0" :src="produtoImg" />
    </div>
    <div class="produtoInfo">
      <h4 class="pdt-title text-title-6 text-neutral-100">
        Estrogonoff de frango com arroz e batata a dorê!
      </h4>
      <p class="text-paragraph-3 text-neutral-75 font-thin">
        Estrogonoff de peito de frango com arroz branco e batata a dorê! 
      </p>
      <span class="text-paragraph-3 text-neutral-100 font-medium">Serve 1 pessoa (500g)</span>
      <div class="price flex gap-12 items-end">
        <p class="inline text-primary-pure">
          R$ <span>39,90</span>
        </p>
        <p class="inline text-paragraph-3 line-through">
          R$ <span>58,90</span>
        </p>
      </div>

      <div class="time border border-neutral-30 rounded-md">
        <div>
          <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
          <p class="text-neutral-80 text-paragraph-3">15 a 20 minutos</p>
        </div>

        <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-clock"
          ></q-icon>
      </div>
  </div>

  <!-- <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
    <div>
      <p class="text-paragraph-3 text-neutral-80">{{ header }} carne</p>
      <span class="text-paragraph-4 text-neutral-75">Escolha até 10 opções</span>
    </div>

    <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">Obrigatório</span>
    <q-icon
      size="1.5rem"
      name="svguse:/icons.svg#icon-check"
    ></q-icon>
  </div> -->

  <q-form
    ref="form"
    class="flex flex-col h-full flex-nowrap"
    @submit.prevent="handleAddToCart()"
  >
    <MobileListHeader />

    <!-- LISTA COM RADIO BUTTONS-->
    <div >
      <q-list padding>
        <q-item clickable v-ripple>
          <q-item-section class="py-14 px-6">
            <q-item-label 
              class="text-neutral-100 text-paragraph-3 font-light" 
            >1° Ao ponto</q-item-label>
          </q-item-section>

          <q-item-section>
            <q-radio dense v-model="pontoDaCarne" left-label size="sm" val="aoPonto" />
          </q-item-section>
        </q-item>

        <q-separator spaced />

        <q-item clickable v-ripple>
          <q-item-section class="py-14 px-6 w-fit">
            <q-item-label 
              class="text-neutral-100 text-paragraph-3 font-light" 
            >1° Bem passada</q-item-label>
          </q-item-section>

          <q-item-section>
            <q-radio dense v-model="pontoDaCarne" left-label size="sm" val="bemPassada" />
          </q-item-section>
        </q-item>

        <q-separator spaced />

        <q-item clickable v-ripple>
          <q-item-section class="py-14 px-6">
            <q-item-label 
              class="text-neutral-100 text-paragraph-3 font-light" 
            >1° Mal passada</q-item-label>
          </q-item-section>

          <q-item-section>
            <q-radio dense v-model="pontoDaCarne" left-label size="sm" val="malPassada" />
          </q-item-section>
        </q-item>

      </q-list>
    </div>

    <!-- MobileListHeader | Acompanhamentos -->
    <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
      <div
      >
        <p class="text-paragraph-3 text-neutral-80">Adicione acompanhamentos</p>
        <span class="text-paragraph-4 text-neutral-75">Escolha até 10 opções</span>
      </div>

      <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">Opcional</span>
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-check"
      ></q-icon>
    </div>

    <q-list bordered>
      <q-item clickable v-ripple class="item-wrapper">
        <q-item-section>
          <p class="text-paragraph-2 text-neutral-100 font-light">Alface</p>
          <span class="text-paragraph-3 text-neutral-75 font-light">+ 3,00</span>
        </q-item-section>

        <q-item-section class="relative" avatar>
          <q-avatar rounded class="w-[56px] h-[56px] mr-64">
            <img :src="alface" class="w-full object-cover" width="76px" />
          </q-avatar>

          <div class="absBtn absolute right-20 z-10 top-1/2">
            <ButtonCounter />
          </div>
        </q-item-section>
      </q-item>

      <q-separator />

      <q-item clickable v-ripple class="item-wrapper">
        <q-item-section>
          <p class="text-paragraph-2 text-neutral-100 font-light">Bacon</p>
          <span class="text-paragraph-3 text-neutral-75 font-light">+ 3,00</span>
        </q-item-section>

        <q-item-section class="relative" avatar>
          <q-avatar rounded class="mr-64 w-[56px] h-[56px] relative">
            <img :src="bacon" class="w-full object-cover" width="76px" />
          </q-avatar>

          <div class="absBtn absolute right-20 z-10 top-1/2">
            <ButtonCounter />
          </div>
        </q-item-section>
      </q-item>
    </q-list>

    <!-- MobileListHeader | Sobremesa -->
    <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
      <div
      >
        <p class="text-paragraph-3 text-neutral-80">Adicione Sobremesas ao pedido</p>
        <span class="text-paragraph-4 text-neutral-75">Escolha até 10 opções</span>
      </div>

      <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">Opcional</span>
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-check"
      ></q-icon>
    </div>

    <q-list bordered>
      <q-item clickable v-ripple class="item-wrapper">
          <q-item-section>
            <p class="text-paragraph-2 text-neutral-100 font-light">Brownie de avelã</p>
            <p class="text-paragraph-4 text-neutral-75 font-light">70g</p>
            <span class="text-paragraph-3 text-neutral-75 font-light">+ 9,00</span>
          </q-item-section>

          <q-item-section avatar>
            <q-avatar rounded class="mr-20 w-[56px] h-[56px]">
              <img :src="brownie" class="w-full" width="76px" />
            </q-avatar>
          </q-item-section>

          <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-adicionar"
          ></q-icon>
        </q-item>
    </q-list>

    <!-- MobileListHeader | Bebidas -->
    <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
      <div
      >
        <p class="text-paragraph-3 text-neutral-80">Adicione bebidas ao pedido</p>
        <span class="text-paragraph-4 text-neutral-75">Escolha até 10 opções</span>
      </div>

      <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">Opcional</span>
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-check"
      ></q-icon>
    </div>

    <q-list bordered>
      <q-item clickable v-ripple class="item-wrapper">
          <q-item-section>
            <p class="text-paragraph-2 text-neutral-100 font-light">Coca Cola Lata</p>
            <span class="text-paragraph-3 text-neutral-75 font-light">+ 8,00</span>
          </q-item-section>

          <q-item-section avatar>
            <q-avatar rounded class="mr-20 w-[56px] h-[56px]">
              <img :src="coca" class="w-full" width="76px" />
            </q-avatar>
          </q-item-section>

          <q-icon
            size="1.5rem"
            name="svguse:/icons.svg#icon-adicionar"
          ></q-icon>
        </q-item>
    </q-list>

    <div class="mx-20 my-24">
      <o-input
        label="Alguma observação?"
        size="lg"
        type="textarea"
        name="descricao_prato"
        placeholder="Ex: tirar cebola, maionese à parte etc"
        counter
        maxlength="140"
        :model-value="observacao"
      ></o-input>
    </div>

    <q-separator />

    <footer class="mx-20 pt-8 flex gap-8 items-center">
      <ButtonCounter />

      <OButton size="lg" primary type="submit" align="between" class="flex-1">
        <p class="text-paragraph-3">Adicionar</p>
        <p class="text-paragraph-3"><span class="text-paragraph-4 mr-8 text-neutral-30">R$</span> 45,90</p>
      </OButton>
    </footer>

    <br />
  </q-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/HeaderMobile/HeaderMobile.vue';
import ButtonCounter from 'src/components/ButtonCounter/ButtonCounter.vue'
import produtoImg from 'src/assets/img/strogonofff.png'
import ProductMobileInfo from 'src/components/ProductMobileInfo/ProductMobileInfo.vue'
import MobileListHeader from 'src/components/MobileListHeader/MobileListHeader.vue'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'

import alface from 'src/assets/img/alface.png'
import bacon from 'src/assets/img/bacon.png'
import brownie from 'src/assets/img/brownie.png'
import coca from 'src/assets/img/coca.png'

const observacao = ref('')
const dense = ref(false)

const listHeader = [
{
    id: 1,
    header_title: 'Escolha o ponto da carne',
    option: 'Obrigatório'
  },
  {
    id: 2,
    header_title: 'Adicione acompanhamentos',
    option: 'Opcional'
  },
  {
    id: 3,
    header_title: 'Adicione Sobremesas ao pedido',
    option: 'Opcional'
  },
  {
    id: 4,
    header_title: 'Adicione bebidas ao pedido',
    option: 'Opcional'
  },
]

const pontoDaCarne = ref('aoPonto')

const produto = [
  {
    id: 0,
    nome_produto: 'Fettucine ao molho a bolonesa!',
    descricao_produto:
      'Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado! Foto Ilustrativa - Prato Individual.',
    serve_pessoas: {
      qtde: 1,
      gramas: 500,
    },
    preco: {
      preco_antigo: '32,90',
      preco_novo: '49,90',
    },
    tempo: '15 - 20'
  },
]

const handleAddToCart = () => {
  alert('Item adicionado ao carrinho!')
}
</script>

<style lang="sass">
  .produtoInfo
    display: flex
    flex-direction: column
    gap: .75rem
    padding: 1.25rem 

  .time
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  
  .list-header
    padding: .75rem 1.25rem
    display: flex
    gap: .75rem
    justify-content: space-between
    align-items: center

  .tag
    padding: .25rem .5rem

  .q-radio__label
    margin-left: 0

  q-item
    padding: 7px

  .q-img__image
    border-radius: 0

  .item-wrapper
    display: flex
    align-items: center
    padding: .625rem 1.25rem

  .buyBtn
    padding: .75rem

  .qtde input
    text-align: center
    height: 40px

  .absBtn
    transform: translate(0, -50%)

  textarea
    resize: none
</style>
