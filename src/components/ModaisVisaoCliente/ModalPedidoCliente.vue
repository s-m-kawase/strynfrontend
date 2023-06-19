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
            <div class="col-1 flex-1">
              <p
                class="text-neutral-100 text-title-6"
                v-if="status_pedido_obj.show_status === true"
              >
                {{ singlePedidoCliente?.status_pedido }}
              </p>
              <p class="text-neutral-75 text-paragraph-3"
                v-if="status_pedido_obj.dados_horario" > Pedido nº
                <span>{{ singlePedidoCliente?.id }}</span> -
                <span>{{ data }} | {{ horario }}</span>
              </p>
              <p
                v-else
                class="text-paragraph-3 flex-1"
                :style="`color: rgba(var(--${status_pedido_obj.cor_texto}),1)`"
              >
                {{ status_pedido_obj.texto }}
              </p>
            </div>
            <div class="col-2">
              <q-icon
                size="1.5rem"
                :name="`svguse:/icons.svg#${status_pedido_obj.icone}`"
              ></q-icon>
            </div>
          </div>
          <div class="time-content mt-12">
            <OButton
              size="md"
              secondary
              type="button"
              class="w-full"
              to="/cliente"
              @click="close()"
            >
              <span class="text-paragraph-3 !font-normal">
                Ver cardápio completo
              </span>
            </OButton>
          </div>
        </div>
        <CardDetalhesPedido
          class="mt-12"
          :item_pedidos="singlePedidoCliente?.itens_read"
          :num_pedido="singlePedidoCliente?.id"
        />
        <CardResumoValores
          class="mt-6"
          :subtotal="singlePedidoCliente?.subtotal"
          :total_taxa_servico_no_pedido="
            singlePedidoCliente?.total_taxa_servico_no_pedido
          "
          :total="singlePedidoCliente?.total"
        />

        <CardPagamento
          class="mt-6"
          :forma_pagamento="singlePedidoCliente?.pagamentos_read[0]?.pagamento"
          v-if="singlePedidoCliente?.pagamentos_read?.length"
        />
        <div class="btn-container mt-12 flex justify-center">
          <OButton size="md" tertiary type="button">
            <span class="text-paragraph-3 !font-normal">
              Adicionar à sacola novamente
            </span>
          </OButton>
        </div>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, onMounted, computed, watch } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OButton from 'src/components/Button/OButton.vue'
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from 'src/components/PedidosCliente/CardDetalhesPedido.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import coca from 'src/assets/img/coca.png'
import strogonoff from 'src/assets/img/strogonofff.png'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { storeToRefs } from 'pinia'

// const { modalSelecaoMesa } = inject('modalSelecaoMesa')

const { modalSacola } = inject('modalSacola')

const { getSinglePedidoCliente } = usePedidosClientesStore()

const { singlePedidoCliente } = storeToRefs(usePedidosClientesStore())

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

// function handleClickModalSacola() {
//   modalSelecaoMesa.open()
// }

// const icone_status = computed(() => {
//   if (!singlePedidoCliente.value) return
//   if (
//     singlePedidoCliente.value.status_pedido === 'Em preparo' ||
//     singlePedidoCliente.value.status_pedido === 'Aguardando preparo'
//   )
//     return 'icon-clock'
//   else if (singlePedidoCliente.value.status_pedido === 'Concluído')
//     return 'icon-sucess'
//   else if (singlePedidoCliente.value.status_pedido === 'Cancelado')
//     return 'icon-cancel'
//   return ''
// })

const status_pedido_obj = ref({
  icone: '',
  horario: '',
  dados_horario: {
    tempo_estimado: '',
    tempo_estimado_minutos: 0,
  },
  texto: '',
  cor_texto: '',
  cor_barra: '',
})

watch(
  () => singlePedidoCliente.value?.status_pedido,
  (v) => {
    if (v === 'Em preparo' || v === 'Aguardando Preparo') {
      status_pedido_obj.value = {
        icone: 'icon-clock',
        dados_horario: {
          tempo_estimado: 'ESTÁTICO',
          tempo_estimado_minutos: 'ESTÁTICO',
        },
        texto: 'Seu pedido está sendo preparado',
        cor_texto: 'text-neutral-75',
        cor_barra: '',
        progress: 0.5,
        show_status: true,
      }
    } else if (v === 'Aguardando Pagamento Mesa') {
      status_pedido_obj.value = {
        icone: 'icon-time-coins',
        dados_horario: null,
        texto: 'Aguarde o garçom para realizar o pagamento',
        cor_texto: 'cor-aguardando-pagamento-mesa',
        cor_barra: 'orange-status',
        progress: 1,
        show_status: false,
      }
    } else if (v === 'Concluído') {
      return 'icon-check'
    } else if (v === 'Cancelado') {
      status_pedido_obj.value = {
        icone: 'icon-cancel',
        dados_horario: null,
        texto:
          'Seu pedido foi cancelado, o estorno do seu pagamento será realizado.',
        cor_texto: 'cor-status-cancelado',
        cor_barra: 'cancelado-status',
        progress: 1,
        show_status: false,
      }
    }
  },
  {
    immediate: true,
  }
)

const data = computed(() => {
  if (!singlePedidoCliente.value) return
  const data = new Date(singlePedidoCliente.value.data_criacao)
  const data_formatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  return data_formatada
})

const horario = computed(() => {
  if (!singlePedidoCliente.value) return
  const data = new Date(singlePedidoCliente.value.data_criacao)
  const horario = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return horario
})

function handleClickModalSacola(id) {
  if (!id) return
  modalSacola.open({ id })
}

onMounted(async () => {
  await getSinglePedidoCliente(props.state.id)
})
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
