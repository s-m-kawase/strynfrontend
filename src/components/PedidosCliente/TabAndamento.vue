<template>
  <div class="p-20">
    <q-tabs
      v-model="tab"
      class="text-teal"
      indicator-color="transparent"
      active-color="primary"
      active-class="active-tab"
    >
      <q-tab
        v-for="(pedido, index) in pedidosEmAndamento"
        :key="pedido.id"
        class="tab-personalizada text-paragraph-2"
        :name="`pedido-${index + 1}`"
        :label="`Pedido ${index + 1}`"
        @click="handleClickTabPedido(pedido.id)"
      />
    </q-tabs>

    <template v-if="!isLoading && pedidoAtual">
      <CardStatusPedido
        class="mt-12"
        :horario_atualizacao="pedidoAtual.data_atualizacao"
        :status_pedido="pedidoAtual.status_pedido"
        :tempo_estimado="tempoEstimado"
        :horario_pedido="horarioPedido"
        :tempo_estimado_restaurante_formatado="
          tempoEstimadoRestauranteFormatado
        "
      />

      <div class="card-mesa mt-12">
        <div class="flex items-center justify-between">
          <div class="col-1">
            <p class="text-neutral-75 text-paragraph-4">Você está na mesa</p>
            <p
              class="text-neutral-80 text-paragraph-1 inline-flex items-center"
            >
              {{ pedidoAtual.numero_mesa ? pedidoAtual.numero_mesa : '-' }}
            </p>
          </div>
          <div class="col-2" v-if="false">
            <OButton tertiary size="md">
              <span class="text-paragraph-3 !font-normal"> Trocar </span>
            </OButton>
          </div>
        </div>
      </div>

      <CardDetalhesPedido
        class="mt-12"
        :item_pedidos="pedidoAtual.itens_read"
        :num_pedido="pedidoAtual.id"
      />
      <CardResumoValores
        class="mt-6"
        :subtotal="pedidoAtual.subtotal"
        :total_taxa_servico_no_pedido="pedidoAtual.total_taxa_servico_no_pedido"
        :cupom="pedidoAtual.cupom"
        :total="pedidoAtual.total"
      />
      <CardPagamento
        class="mt-6"
        :forma_pagamento="pedidoAtual.pagamentos_read[0]?.pagamento"
      />
      <!-- <div
        class="btn-container mt-12 flex justify-center"
        v-if="pedidoAtual.status_pedido !== 'Estornado'"
      >
        <OButton
          size="md"
          tertiary
          type="button"
          @click="handleClickCancelarPedido(pedidoAtual.id, 'Cancelado')"
        >
          <span class="text-paragraph-3 !font-normal text-alert-error">
            Cancelar Pedido
          </span>
        </OButton>
      </div> -->
    </template>
    <NaoEncontrado
      v-else-if="!isLoading && !pedidosEmAndamento.length"
      :icon="'icon-bag-shopping-cross-delete'"
      text="Não há pedidos em andamento!"
    />
  </div>
</template>

<script setup>
import { ref, inject, onMounted, computed, watch} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { addMinutes, format } from 'date-fns'
import OButton from 'src/components/Button/OButton.vue'
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from './CardDetalhesPedido.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'
import CardStatusPedido from 'components/PedidosCliente/CardStatusPedido.vue'
import OLoading from 'components/OLoading/OLoading.vue'
import NaoEncontrado from 'components/NaoEncontrado/NaoEncontrado.vue'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import ModalConfirm from 'src/components/ModaisVisaoCliente/ModalConfirm.vue'
import { Cookies, useQuasar } from 'quasar'
import { useAuthStore } from 'stores/auth.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { storeToRefs } from 'pinia'

const $q = useQuasar()
const tab = ref('pedido-1')
const pedidoAtual = ref(null)
const tempoEstimado = ref(null)
const horarioPedido = ref(null)
const tempoEstimadoRestauranteFormatado = ref(null)

const { user } = useAuthStore()



const route = useRoute()

const router = useRouter()

const {novoCliente} = storeToRefs(useUsuarioStore())
const { alterarStatusPedido } = usePedidosClientesStore()

const { isLoading, getPedidosCliente, pedidosCliente } =
  inject('pedidosCliente')


async function handleClickTabPedido(idPedido) {
  pedidoAtual.value = pedidosCliente.value.find(
    (pedido) => pedido.id === idPedido
  )
}

const pedidosEmAndamento = computed(() => {
  const statusIgnorados = ['Sacola', 'Concluído', 'Cancelado']
  const pedidosFiltrados = pedidosCliente.value.filter(
    (pedido) => !statusIgnorados.includes(pedido.status_pedido)
  )
  return pedidosFiltrados
})


/**
 * description - Altera o status do pedido para cancelado
 * @param {*} id
 * @param {*} status
 */
async function handleClickCancelarPedido(id, status) {
  await alterarStatusPedido(id, status)
  pedidoAtual.value = pedidosCliente.value.find((pedido) => pedido.id === id)
}



function setTempoEstimado() {
  if (!pedidoAtual.value.restaurante_read.tempo_estimado_read) return
  const tempoEstimadoRestaurante = Number(
    pedidoAtual.value.restaurante_read.tempo_estimado_read[0].tempo.replace(
      'minutos',
      ''
    )
  )
  const dataAtual = new Date(pedidoAtual.value.data_atualizacao)
  const novaDataHora = addMinutes(dataAtual, tempoEstimadoRestaurante)
  const formatoLocal = 'HH:mm'
  const novaDataHoraFormatada = format(novaDataHora, formatoLocal)
  horarioPedido.value = format(dataAtual, formatoLocal)
  tempoEstimado.value = novaDataHoraFormatada
  tempoEstimadoRestauranteFormatado.value = tempoEstimadoRestaurante

  const dataAgora = new Date();
  const diferencaMilissegundos = dataAgora.getTime() - dataAtual.getTime();
  const diferencaMinutos = Math.floor(diferencaMilissegundos / 1000 / 60);


  
}

const atualizarPedidos = async () => {
  await getPedidosCliente()
  if (pedidosEmAndamento.value.length > 0) {
    pedidoAtual.value = pedidosEmAndamento.value[0]
    setTempoEstimado()
  }
}

async function openModal() {
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Pedido Efetuado com sucesso!',
      text: '<p>Enquanto preparamos seu pedido, faça seu cadastro e facilite futuras compras conosco.</p> <p class="mt-16">Obrigado por escolher nosso restaurante. Sua satisfação é nossa prioridade! Bom apetite! 🥳🍔</p>',
      confirmText: 'Cadastrar',
      persistent: false,
      cancel: true,
    },
  })
  .onOk(() => {
   handleClickLoginCliente()
  })
  .onCancel(() => {

        console.log('>>>> Cancel')
      })

}


watch(
  () => pedidosEmAndamento.value,
  (v) => {

    handleClickTabPedido(v[0]?.id);
  },
  { immediate: true }
);


function handleClickLoginCliente(){
  router.push({ name: 'login', params: route.params })
}


onMounted(async () => {
  await getPedidosCliente()
  const usuarioNovo = Cookies.get('usuario_novo') ? Cookies.get('usuario_novo') : null
  if (usuarioNovo) {
    openModal()
  }
  if (pedidosEmAndamento.value.length > 0) {
    pedidoAtual.value = pedidosEmAndamento.value[0]
    setTempoEstimado()
  }

})



</script>

<style lang="sass" scoped>

.card-mesa
  background-color: rgba(var(--white), 1)
  padding: .75rem
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem


.tab-personalizada
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  background-color: rgba(var(--white), 1)
  color: rgba(var(--neutral-100), 1)
  height: 2rem
  min-height: auto !important
  & + .tab-personalizada
    margin-left: .5rem


.active-tab
  color: rgba(var(--primary), 1)
  border-color: rgba(var(--primary-100), 1)
</style>
