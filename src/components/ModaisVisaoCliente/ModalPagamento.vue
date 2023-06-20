<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :maximized="true"
    :class="{ 'height-footer': heightFooter }"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" style="background-color: #f8f9fa">
      <HeaderMobile title="Sacola" :showButton="true" @click:close="close()" />
      <q-form ref="form" @submit.prevent="submitAForm">
        <q-list
          v-if="sacola"
          class="border-b border-b-neutral-30 mt-[76px] rounded-md mx-20 overflow-hidden flex flex-col gap-12"
        >
          <ItemSacola
            subtitle="Nº da sua mesa"
            :title="mesaSelecionada"
            :buttonMessage="mesaSelecionada ? 'Alterar' : 'Selecione'"
            :showIcon="false"
            @click:open="handleClickModalMesa"
          />
          <ItemSacola
            subtitle="Tempo estimado"
            :title="sacola.restaurante_read.tempo_estimado_read[0].tempo"
            :showIcon="true"
          />
          <CardResumoValores
            :subtotal="sacola.subtotal"
            :total_taxa_servico_no_pedido="sacola.total_taxa_servico_no_pedido"
            :total="sacola.total"
          />
          <q-card class="card-pagamento" flat>
            <div
              class="card-pagamento-header border-b border-b-neutral-30 border-dashed"
            >
              <h3 class="text-neutral-100 text-title-6">Formas de pagamento</h3>
              <OButton
                tertiary
                size="sm"
                height="md"
                class="text-title-9"
                @click="handleClickFormaPagamento"
              >
                Selecionar
              </OButton>
            </div>
            <div class="card-pagamento-content" v-if="formaPagamento">
              <q-icon size="1.5rem" name="svguse:/icons.svg#icon-card"></q-icon>
              <div class="flex flex-col ml-12">
                <p class="text-neutral-75 paragraph-8">
                  {{ formaPagamento }}
                </p>
              </div>
            </div>
          </q-card>

          <q-card class="card-cupom" flat>
            <div
              class="card-cupom-header border-b border-b-neutral-30 border-dashed"
            >
              <h3 class="text-neutral-100 text-title-6">Cupom de desconto</h3>
            </div>
            <div class="card-cupom-content">
              <div class="card-cupom-content-wrapper">
                <o-input
                  size="md"
                  type="text"
                  name="name"
                  v-model="cupom"
                />
                <OButton primary size="md" type="button" class="w-full">
                  <span
                    class="text-paragraph-3 !font-normal"
                    @click="handleClickValidar"
                  >
                    Validar</span
                  >
                </OButton>
              </div>
              <p
                class="inline-flex items-center text-alert-green text-paragraph-3 mt-6"
                v-if="false"
              >
                <q-icon size="1.25rem" name="check"></q-icon>
                Cupom válido
              </p>
            </div>
          </q-card>
        </q-list>

        <q-footer
          bordered
          class="bg-white text-primary px-20 pt-8 pb-32 lg:max-w-[350px] lg:mx-auto"
        >
          <q-item clickable v-ripple class="flex flex-col !p-0">
            <q-item-section class="!ml-0">
              <OButton
                size="lg"
                primary
                type="button"
                class="w-full"
                v-if="!mesaSelecionada"
                @click="handleClickModalMesa"
              >
                <span class="text-paragraph-3 !font-normal">
                  Selecione a mesa</span
                >
              </OButton>
              <OButton
                size="lg"
                primary
                type="button"
                class="w-full"
                v-else-if="!formaPagamento"
                @click="handleClickFormaPagamento"
              >
                <span class="text-paragraph-3 !font-normal">
                  Selecione uma forma de pagamento</span
                >
              </OButton>
              <OButton v-else size="lg" primary type="submit" class="w-full">
                <span class="text-paragraph-3 !font-normal">
                  Finalizar pagamento</span
                >
              </OButton>
            </q-item-section>
          </q-item>
        </q-footer>
      </q-form>
    </q-layout>
  </q-dialog>
  <ModalFormaPagamento
    :state="stateModalFormaPagamento"
    :open="openModalFormaPagamento"
    :close="closeModalFormaPagamento"
  />

  <ModalSelecaoMesa
    :state="stateModalSelecaoMesa"
    :open="openModalSelecaoMesa"
    :close="closeModalSelecaoMesa"
    @update:mesa_selecionada="handleMesaSelecionada"
  />
</template>

<script setup>
import { ref, onMounted, inject, provide } from 'vue'
import { loadStripe } from '@stripe/stripe-js'
import { api } from 'boot/axios'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useRouter } from 'vue-router'
import useModal from 'src/composables/useModal'
import ItemSacola from 'src/components/VisaoCliente/ItemSacola.vue'
import OButton from 'src/components/Button/OButton.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import useStripePayment from 'composables/useStripePayment'
import ModalFormaPagamento from 'components/ModaisVisaoCliente/ModalFormaPagamento.vue'
import ModalSelecaoMesa from 'src/components/ModaisVisaoCliente/ModalSelecaoMesa.vue'
import OInput from 'components/Input/OInput.vue'

const cupom = ref('')

const route = useRouter()

const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY)
const stripe = ref(null)
const formaPagamento = ref(null)

// const mesaSelecionada = inject('mesaSelecionada')

const { idPedido } = storeToRefs(usePedidosClientesStore())
const { validarCupom } = useSacolaStore()
const { sacola } = storeToRefs(useSacolaStore())

provide('formaPagamento', formaPagamento)

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
  heightFooter: { type: Boolean, default: true },
})
const mesaSelecionada = ref(null)

const mesas = ref([
  {
    id: 0,
    nome: 'Mesa 1',
    numero: 1,
  },
  {
    id: 1,
    nome: 'Mesa 2',
    numero: 2,
  },
  {
    id: 2,
    nome: 'Mesa 3',
    numero: 3,
  },
])

async function stripeSubmit() {
  try {
    const { data } = await api.get(
      `${process.env.API_URL}pedido/${sacola.value.id}/create_checkout_session/`
    )
    stripe.value.redirectToCheckout({
      sessionId: data.session_id,
    })
  } catch (error) {
    console.log(error)
  }
}

async function redirectToAndamentoTab() {
  await route.push({
    push: `/cliente/pedidos/`,
    name: 'pedidos-cliente',
    params: {
      tab: 'andamento',
    },
  })
}

async function submitPagamentoNaMesa() {
  try {
    await api.patch(`pedido/${sacola.value.id}/`, {
      numero_mesa: mesaSelecionada.value,
      status_pedido: 'Aguardando Pagamento Mesa',
    })
    await api.get(`pedido/${idPedido.value}/criar_pagamento_na_mesa/`)
    await props.close()
    await redirectToAndamentoTab()
    sacola.value = null
    idPedido.value = null
  } catch (error) {
    console.log(error)
  }
}

async function submitAForm() {
  if (formaPagamento.value === 'Pagamento online') {
    await stripeSubmit()
  } else if (formaPagamento.value === 'Pagamento na mesa') {
    await submitPagamentoNaMesa()
  }
}

const {
  state: stateModalFormaPagamento,
  open: openModalFormaPagamento,
  close: closeModalFormaPagamento,
  setState: setStateModalFormaPagamento,
} = useModal()

const {
  state: stateModalSelecaoMesa,
  open: openModalSelecaoMesa,
  close: closeModalSelecaoMesa,
  setState: setStateModalSelecaoMesa,
} = useModal()

provide('modalFormaPagamento', {
  modalFormaPagamento: {
    state: stateModalFormaPagamento,
    open: openModalFormaPagamento,
    close: closeModalFormaPagamento,
    setState: setStateModalFormaPagamento,
  },
})

provide('modalSelecaoMesa', {
  modalSelecaoMesa: {
    state: stateModalSelecaoMesa,
    open: openModalSelecaoMesa,
    close: closeModalSelecaoMesa,
    setState: setStateModalSelecaoMesa,
  },
})

setStateModalSelecaoMesa({ data: { mesas: mesas.value } })

function handleClickModalMesa() {
  openModalSelecaoMesa()
}

function handleClickFormaPagamento() {
  openModalFormaPagamento()
}

async function handleMesaSelecionada(value) {
  mesaSelecionada.value = value
  closeModalSelecaoMesa()
}

async function handleClickValidar() {
  if (!cupom.value) return
  await validarCupom(sacola.value.id, cupom.value)
}

onMounted(async () => {
  stripe.value = await stripePromise
  console.log(stripe.value)
})
</script>

<style lang="sass" scoped>
.resumo
  border-radius: 6px
  display: flex
  flex-direction: column
  background: white

.card-pagamento
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem
    display: flex
    align-items: center

.card-cupom
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem
    &-wrapper
      display: grid
      grid-template-columns: 1fr 4.1875rem
      gap: .375rem
</style>
