<template>
  <q-card class="card-cozinha" flat>
    <q-card-section
      class="!p-16 rounded-t-md"
      :style="{ backgroundColor: `rgba(${colorBadge}, 1)` }"
    >
      <div class="flex items-center justify-between">
        <div class="col-1">
          <span class="title-section text-caps-3 block">Nome</span>
          <p class="text-paragraph-1 text-white">
            {{
              pedido.cliente_read.cliente
                ? pedido.cliente_read.cliente?.nome_cliente
                : pedido.nome_cliente
            }}
          </p>
        </div>
        <div class="col-2">
          <span class="title-section text-caps-3 block">Pedido</span>
          <p class="text-paragraph-1 text-white text-right">#{{ pedido.id }}</p>
        </div>
      </div>
      <div class="flex items-center justify-between mt-12">
        <h3 class="text-title-11 text-white">Mesa {{ pedido.numero_mesa }}</h3>
        <p class="text-paragraph-2" style="color: rgba(var(--white), 0.8)">
          {{ pedido.status_pedido }}
        </p>
      </div>
      <div class="mt-12">
        <p
          class="text-white"
          :class="$q.screen.lt.sm ? 'text-paragraph-2' : 'text-paragraph-1'"
          v-if="
            pedido?.status_pedido === 'Aguardando Preparo' ||
            pedido?.status_pedido === 'Em preparo'
          "
        >
          Entregar até {{ horarioEntrega }}
        </p>
      </div>
    </q-card-section>
    <q-card-actions class="!px-8" vertical>
      <OButton
        size="lg"
        class="w-full mb-4"
        cancel
        primary
        v-if="pedido.status_pedido === 'Em preparo'"
        @click="$emit('atualizar-status', pedido.id, 'Cancelado')"
        >Cancelar pedido</OButton
      >
      <OButton
        size="lg"
        class="w-full"
        primary
        v-if="pedido.status_pedido === 'Em preparo'"
        @click="$emit('atualizar-status', pedido.id, 'Concluído')"
        :disabled="!todosItensEstaoProntos"
        >Concluir pedido</OButton
      >
      <OButton
        size="lg"
        class="w-full"
        secondary
        v-if="pedido.status_pedido === 'Aguardando Preparo'"
        @click="$emit('atualizar-status', pedido.id, 'Em preparo')"
        >Começar</OButton
      >
    </q-card-actions>
    <CardToDo
      :status_pedido="pedido.status_pedido"
      :itens_pedido="pedido.itens_read"
      class="rounded-b-md"
      @atualizar-item-pedido="(id, status)=>$emit('atualizar-item-pedido', id, status)"
    />
  </q-card>
</template>

<script setup>
import { ref, computed, watch, inject, onMounted } from 'vue'
import OBadge from 'components/Badge/OBadge.vue'
import OButton from 'components/Button/OButton.vue'
import CardToDo from 'components/Cozinha/CardToDo.vue'
import { debounce } from 'quasar'
import { format } from 'date-fns'
import GLOBAL from 'utils/GLOBAL.js'


const props = defineProps({
  pedido: {
    type: Object,
    required: true,
  },
  situacaoPedido: {
    type: String,
  },
})

const horarioEntrega = ref(null)

const todosItensEstaoProntos = computed(() => {
  return props.pedido.itens_read.every(
    (item) => item.item_pronto === true
  )
})

const emit = defineEmits(['atualizar-status', 'atualizar-item-pedido'])

watch(
  () => props.pedido.status_pedido,
  (v) => {
    if (v === 'Aguardando Preparo') {
      console.log('Aguardando Preparo')
    }
  }
)



function calcularHorarioEntrega() {  
  const tempoLimiteMili =
   GLOBAL.converterHoraParaMinutos(props.pedido.restaurante_read.tempo_limite) *
    60 *
    1000
  const horaStatusAguardandoPreparo = new Date(
    props.pedido.hora_status_aguardando_preparo
  )
  const tempo = new Date(
    horaStatusAguardandoPreparo.getTime() + tempoLimiteMili
  )
  const tempoFormatado = format(tempo, 'HH:mm')
  horarioEntrega.value = tempoFormatado
}

const colorBadge = computed(() => {
  if (
    props.situacaoPedido === 'tempo_ideal' ||
    props.pedido.status_pedido === 'Concluído'
  ) {
    return '28, 192, 102'
  } else if (props.situacaoPedido === 'tempo_medio') {
    return '210, 175, 0'
  } else if (props.situacaoPedido === 'tempo_limite') {
    return '236,141,53'
  } else if (
    props.situacaoPedido === 'tempo_atrasado' ||
    props.pedido.status_pedido === 'Cancelado'
  ) {
    return '236,53,57'
  }

  return '209,209,209'
})

onMounted(() => {
  calcularHorarioEntrega()
})
</script>

<style lang="sass" scoped>

.title-section
  color: rgba(255, 255, 255, 0.80)
.card-cozinha
  // max-width: 200px
  width: 100%
</style>
