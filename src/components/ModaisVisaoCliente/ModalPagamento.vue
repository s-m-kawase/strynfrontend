<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    :class="{ 'height-footer': heightFooter }"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-pull-to-refresh @refresh="refresh">
      <q-layout view="hHh lpr lFf" style="background-color: #f8f9fa">
        <HeaderMobile
          title="Sacola"
          :showButton="true"
          @click:close="close()"
          @click:limpar="handleClickRemoverTodosPedidos"
        />
        <q-form ref="form" @submit.prevent="submitAForm">
          <q-list
            v-if="sacola"
            class="border-b border-b-neutral-30 pt-[76px] pb-[100px] rounded-md mx-20 overflow-hidden flex flex-col gap-12"
          >
            <ItemSacola
              subtitle="Nº da sua mesa"
              :title="mesaSelecionada ? mesaSelecionada : '-'"
              :buttonMessage="mesaSelecionada ? 'Alterar' : 'Selecione'"
              :showIcon="false"
              @click:open="handleClickModalMesa"
            />
            <q-item
              class="border border-neutral-30 bg-white !p-0"
              v-if="!user.access"
            >
              <q-item-section>
                <div class="border-b border-b-neutral-30 border-dashed p-12">
                  <h3 class="text-neutral-100 text-title-6">Dados cliente</h3>
                </div>
                <div class="p-12">
                  <o-input
                    size="md"
                    class="mb-16"
                    type="text"
                    name="name"
                    label="Nome"
                    color="primary"
                    required
                    v-model="dadosCliente.nome"
                    @rules="[(val) => !!val || 'Campo Obrigatorio']"
                  />

                  <o-input
                    size="md"
                    type="email"
                    name="email"
                    label="E-mail"
                    color="primary"
                    required
                    ref="emailRef"
                    v-model="dadosCliente.email"
                    @rules="[(val) => !!val || 'Campo Obrigatorio']"
                  />
                  <o-input
                    v-if="pagamentoNoPix"
                    class="mt-16"
                    size="md"
                    type="text"
                    name="cpf"
                    label="CPF"
                    color="primary"
                    required
                    mask="###.###.###-##"
                    unmasked-value
                    v-model="dadosCliente.cpf"
                    @rules=";[(val) => !!val || 'Campo Obrigatorio']"
                  />
                </div>
              </q-item-section>
            </q-item>

            <CardResumoValores
              :subtotal="sacola.subtotal"
              :taxa_atendimento="taxa_atendimento"
              :cupom="sacola.cupom"
              :total="sacola.total"
            />
            <q-card class="card-pagamento" flat>
              <div
                class="card-pagamento-header border-b border-b-neutral-30 border-dashed"
              >
                <h3 class="text-neutral-100 text-title-6">
                  Formas de pagamento
                </h3>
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
                <q-icon
                  size="1.5rem"
                  name="svguse:/icons.svg#icon-card"
                ></q-icon>
                <div class="flex flex-col ml-12">
                  <p class="text-neutral-75 paragraph-8">
                    {{ formaPagamento }}
                  </p>
                </div>
              </div>
            </q-card>
            <!---->
            <AreaCupom
              v-model:cupom="cupom"
              :loading="isLoading"
              @validar-cupom="handleClickValidarCupom"
              @remover-cupom="handleClickRemoverCupom"
            />
            <AreaGorjeta
              v-model:gorjeta="taxa_atendimento"
              :taxa_atendimento="taxa_atendimento"
              :loading="isLoading"
              @adicionar-gorjeta="handleClickAddGorjeta"
            />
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
                  v-if="
                    !mesaSelecionada &&
                    ultimoCardapio?.restaurante_read.num_obrigatorio
                  "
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
                    Selecione uma forma de pagamento
                  </span>
                </OButton>
                <OButton v-else size="lg" primary type="submit" class="w-full">
                  <span class="text-paragraph-3 !font-normal">
                    Finalizar pagamento
                  </span>
                </OButton>
              </q-item-section>
            </q-item>
          </q-footer>
        </q-form>
      </q-layout>
    </q-pull-to-refresh>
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
import { ref, onMounted, inject, provide, watch, computed } from 'vue'
import { loadStripe } from '@stripe/stripe-js'
import { api } from 'boot/axios'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useRouter } from 'vue-router'
import useModal from 'src/composables/useModal'
import ItemSacola from 'src/components/VisaoCliente/ItemSacola.vue'
import OButton from 'src/components/Button/OButton.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ModalFormaPagamento from 'components/ModaisVisaoCliente/ModalFormaPagamento.vue'
import ModalSelecaoMesa from 'src/components/ModaisVisaoCliente/ModalSelecaoMesa.vue'
import AreaCupom from 'components/Pagamento/AreaCupom.vue'
import AreaGorjeta from 'components/Pagamento/AreaGorjeta.vue'
import { NotifyError } from 'boot/Notify'
import OInput from 'src/components/Input/OInput.vue'
import GLOBAL from 'utils/GLOBAL.js'

import { Cookies, useQuasar } from 'quasar'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useAuthStore } from 'stores/auth.store'

const $q = useQuasar()

const cupom = ref('')

const route = useRouter()

const stripePromise = loadStripe(process.env.STRIPE_PUBLIC_KEY)
const stripe = ref(null)
const formaPagamento = ref(null)

const { getPedidoAtual } = usePedidosClientesStore()
const { idPedido } = storeToRefs(usePedidosClientesStore())
const {
  validarCupom,
  removerCupomDoPedido,
  alterarDadosPedido,
  adicionarTaxaAtendimento,
} = useSacolaStore()
const { sacola, cupomObj, isLoading } = storeToRefs(useSacolaStore())
const { ultimoCardapio } = storeToRefs(useHomeClienteStore())
const { cliente } = storeToRefs(useUsuarioStore())
const { user } = storeToRefs(useAuthStore())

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

const nomeRef = ref('')
const emailRef = ref('')
const taxaAtendimentoRef = ref()
const dadoNome = ref('')

const dadosCliente = ref({
  nome: '',
  email: '',
  cpf: '',
})

const taxa_atendimento = ref(null)

/**
 * Função que redireciona para a tab de andamento ao finalizar o pedido
 */
async function redirectToAndamentoTab() {
  await route.push({
    push: `/cliente/pedidos/`,
    name: 'pedidos-cliente',
    params: {
      tab: 'andamento',
    },
  })
}

/**
 * Função que envia o pagamento via stripe
 */

async function stripeSubmit() {
  try {
    const { data } = await api.get(
      `${process.env.API_URL}pedido/${sacola.value.id}/${
        sacola.value.hash_cliente
          ? `create_checkout_session/?hash_pedido=${sacola.value.hash_cliente}/`
          : 'create_checkout_session/'
      }`
    )
    await alterarDadosPedido(
      sacola.value.id,
      mesaSelecionada.value,
      sacola.value.hash_cliente,
      dadosCliente.value.nome,
      dadosCliente.value.email
    )
    await stripe.value.redirectToCheckout({
      sessionId: data.session_id,
    })
  } catch (error) {
    NotifyError('Erro ao criar sessão de pagamento', error)
    console.log(error)
  }
}

/**
 * Função que envia o pagamento na mesa
 */

async function submitPagamentoNaMesa() {
  try {
    console.log(taxa_atendimento.value)
    const { data } = await api.patch(
      `pedido/${sacola.value.id}/?hash_pedido=${sacola.value.hash_cliente}`,
      {
        numero_mesa: mesaSelecionada.value,
        status_pedido: 'Aguardando Pagamento Mesa',
        nome_cliente: dadosCliente.value.nome,
        email_cliente: dadosCliente.value.email,
      }
    )
    await api.get(`pedido/${idPedido.value}/criar_pagamento_na_mesa/`)
    await props.close()
    await redirectToAndamentoTab()
    sacola.value = null
    idPedido.value = null
  } catch (error) {
    NotifyError('Erro ao criar sessão de pagamento na mesa', error)
    console.log(error)
  }
}

/**
 * Função que envia o pagamento via PIX
 */

async function getURLAsaas() {
  try {
    const response = await api.get(
      `pedido/${sacola.value.id}/criar_cobranca_asaas/`
    )
    console.log('URL =>', response)
    if (!response.data.checkout_url) {
      NotifyError('Erro ao criar sessão de pagamento PIX')
    }

    window.location.href = response.data.checkout_url
    sacola.value = null
    idPedido.value = null
    console.log('response PIX', response);
  } catch (error) {
    NotifyError('Erro ao criar sessão de pagamento PIX', error)
    console.log(error)
  }
}

async function submitPagamentoPIX() {
  try {
    const dadosUsuario = {
      nome_cliente: dadosCliente.value.nome,
      email_cliente: dadosCliente.value.email,
      cpf: dadosCliente.value.cpf,
    }
    console.log('dados', dadosUsuario);

    const url = `pedido/${sacola.value.id}/?hash_pedido=${sacola.value.hash_cliente}`
    
    if (!user.value.access) {
      console.log('entrou');
      const response = await api.patch(url,  dadosUsuario)
      console.log('response pix if', response);
    } else {
      const response = await api.patch(url, user.value.access)
      console.log('response pix else', response);
    }
    await getURLAsaas()
    props.close()
  } catch (error) {
    NotifyError('Erro ao criar sessão de pagamento PIX', error)
    console.log(error)
  }
}

/**
 * Função que reseta os valores do formulário
 */

function resetValues() {
  mesaSelecionada.value = null
  formaPagamento.value = null
  dadosCliente.value.nome = ''
  dadosCliente.value.email = ''
  cupom.value = ''
}

/**
 * Função que é responsável por lidar com submit de acordo com cada situação de pagamento
 */

async function submitAForm() {
  if (formaPagamento.value === 'Pagamento online') {
    await stripeSubmit()
  } else if (formaPagamento.value === 'Pagamento na mesa') {
    await submitPagamentoNaMesa()
  } else if (formaPagamento.value === 'Pagamento no PIX') {
    await submitPagamentoPIX()
  }
  if (!user.value.access) {
    Cookies.set('usuario_novo', true)
  }

  resetValues()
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

/**
 * Função que abre o modal de seleção de mesa
 */

function handleClickModalMesa() {
  $q.dialog({
    title: 'Digite o número da mesa',
    message: 'Por favor informe um nº entre 0 e 100.',
    prompt: {
      model: mesaSelecionada,
      type: 'number',
      min: 1,
      max: 100,
      step: 2,
    },
    cancel: true,
    persistent: true,
  })
    // .onOk(async () => {
    //   handleClickRemoveCategory(id)
    // })
    .onCancel(async () => {
      mesaSelecionada.value = null
    })
}

/**
 * Função que abre o modal de forma de pagamento
 */

function handleClickFormaPagamento() {
  openModalFormaPagamento()
}

/**
 * Função que seta a mesa selecionada
 * @param {number} value
 */

async function handleMesaSelecionada(value) {
  mesaSelecionada.value = value
  closeModalSelecaoMesa()
}

/**
 * Função que valida o cupom
 * @param {number} sacolaID
 * @param {string} cupomValue
 */

async function handleClickValidarCupom(sacolaID, cupomValue) {
  if (!cupomValue.length) return
  await validarCupom(sacolaID, cupomValue)
  cupom.value = ''
}

/**
 * Função que remove o cupom do pedido
 * @param {number} sacolaID
 */

async function handleClickRemoverCupom(sacolaID) {
  await removerCupomDoPedido(sacolaID)
}

async function handleClickRemoverTodosPedidos() {
  await props.close()
}

/**
 * Função que adiciona a taxa de atendimento
 */

async function handleClickAddGorjeta() {
  await adicionarTaxaAtendimento(
    sacola.value.id,
    taxa_atendimento.value.replace(/\./g, '').replace(',', '.'),
    sacola.value.hash_cliente
  )
}

/**
 * Função que atualiza o valor da taxa de atendimento ao carregar a sacola
 */
watch(
  () => sacola.value,
  (v) => {
    if (v.taxa_de_atendimento) {
      taxa_atendimento.value = v.taxa_de_atendimento
    }
  },
  { immediate: true }
)

const pagamentoNoPix = computed(() => {
  if (formaPagamento.value === 'Pagamento no PIX') {
    return true
  }
  return false
})

onMounted(async () => {
  stripe.value = await stripePromise
})

function refresh(done) {
  setTimeout(() => {
    getPedidoAtual(sacola.value.id)
    done()
  }, 1000)
}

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

provide('formaPagamento', formaPagamento)

provide('sacola', sacola)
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
</style>
