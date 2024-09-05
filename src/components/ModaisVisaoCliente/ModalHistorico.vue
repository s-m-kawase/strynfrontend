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
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Histórico de transação" @click:close="close()" />
      <q-page-container class="mt-12 px-20">
          <q-card class="wrapper" flat>
            <div class="item-historico" v-for="transacao in transacoes" :key="transacao.id">
              <h3 class="text-neutral-100 text-paragraph-8">
                {{transacao.tipo}} - {{transacao.bandeira}}
              </h3>
              <p class="text-neutral-75 text-paragraph-6 mt-6">Pedido nº {{ transacao.pedido }}</p>
              <p class="text-neutral-75 text-paragraph-6 mt-6">
                {{ transacao.data }}
              </p>
              <div class="flex items-center justify-between mt-6">
                <p>Total</p>
                <p class="text-title-9 ml-2">
                  <span class="text-paragraph-4 text-neutral-75">R$</span>
                  {{ FMoney(transacao.total) }}
                </p>
              </div>
            </div>

          </q-card>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import axios, { api } from 'boot/axios'
import GLOBAL from 'utils/GLOBAL'
const { FMoney } = GLOBAL

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const sacola = inject('sacola')

const handleClickModalSacola = () => {
  sacola.open()
}

const transacoes = ref([
  {
    id: 0,
    tipo: 'Débito',
    bandeira: 'MASTERCARD',
    pedido: 'Pedido nº 4248',
    data: 'Segunda-feira, 12 Set - 20:04',
    total: 10.67,
  },
  {
    id: 1,
    tipo: 'Débito',
    bandeira: 'MASTERCARD',
    pedido: 'Pedido nº 4249',
    data: 'Terça-feira, 13 Set - 20:04',
    total:20.50,
  },
  {
    id: 2,
    tipo: 'Débito',
    bandeira: 'MASTERCARD',
    pedido: 'Pedido nº 4250',
    data: 'Terça-feira, 13 Set - 21:04',
    total: 15.20,
  },

])
</script>

<style scoped lang="sass">

.grid-pagamento
  display: grid
  grid-template-columns: minmax(5rem, 6.5rem) 1fr
  gap: .75rem


.wrapper
  border: 1px solid rgba(var(--neutral-30), 1)
  background: rgba(var(--white),1)
  position: relative
  padding-left: 12px
  &:before
    content: ''
    position: absolute
    top: 0
    left: 12px
    width: 1px
    height: 100%
    background-color: rgba(var(--neutral-30), 1)
    z-index: 1


.item-historico
  position: relative
  padding: 12px
  &:after
    content: ''
    position: absolute
    top: 16px
    left: -3px
    width: 7px
    height: 7px
    background: rgba(var(--neutral-100), 1)
    border-radius: 50%
    z-index: 2
</style>
