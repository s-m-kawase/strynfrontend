<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Detalhes do pedido" @click:close="close()" />
      <q-page-container class="p-20 mt-20">
          <div class="time">
            <div class="time-header">
              <div class="col-1">
                <p class="text-neutral-100 text-title-6">Tempo estimado</p>
                <p class="text-neutral-75 text-paragraph-3">
                  Pedido nº <span>6184</span> - <span>12 de Set | 20:04</span>
                </p>
              </div>
              <div class="col-2">
                <q-icon
                  size="1.5rem"
                  name="svguse:/icons.svg#icon-sucess"
                ></q-icon>
              </div>
            </div>
            <div class="time-content mt-12">
              <OButton
                size="md"
                secondary
                type="button"
                class="w-full"
                to="/cliente/visao-geral"
                @click="close()"
              >
                <span class="text-paragraph-3 !font-normal">
                  Ver cardápio completo
                </span>
              </OButton>
            </div>
          </div>
          <CardDetalhesPedido class="mt-12" />
          <CardResumoValores class="mt-6" />
          <CardPagamento class="mt-6" />
          <div class="btn-container mt-12 flex justify-center">
            <OButton size="md" tertiary type="button">
              <span class="text-paragraph-3 !font-normal text-alert-error">
                Cancelar Pedido
              </span>
            </OButton>
          </div>
      </q-page-container>
      <!-- <transition-group
        appear
        enter-active-class="animated fadeIn"
        leave-active-class="animated fadeOut"
      >
    </transition-group> -->
    <FooterMobile @openModalSacola="handleClickModalSacola"  />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OButton from 'src/components/Button/OButton.vue'
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from 'src/components/PedidosCliente/CardDetalhesPedido.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import coca from 'src/assets/img/coca.png'
import strogonoff from 'src/assets/img/strogonofff.png'

const { modalSelecaoMesa } = inject('modalSelecaoMesa')

const progress = ref(0.5)
const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})
const slide = 'snap-start'
</script>

<style lang="sass" scoped>
.time
  display: flex
  flex-direction: column
  padding: .75rem
  background: #fff
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  &-header
    display: flex
    justify-content: space-between
    align-items: center
</style>
