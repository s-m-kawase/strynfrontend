<template>
  <q-item
    class="card-pedido transition-all"
    :class="`active-${active}`"
    clickable
    :active="active"
    active-class="active"
    @click="$emit('cliquePedido', pedido.id)"
  >
    <q-item-section>

      <q-item-label
        class="text-neutral-100"
        :class="$q.screen.lt.sm ? 'text-title-5' : 'text-title-4'"
        >{{pedido?.cliente_read.cliente ? pedido?.cliente_read.cliente?.nome_cliente : pedido.nome_cliente }}</q-item-label
      >
      <q-item-label caption>
        <div class="flex items-center flex-nowrap mt-10">
          <p
            class="text-neutral-100"
            :class="$q.screen.lt.sm ? 'text-paragraph-2' : 'text-paragraph-1'"
            v-if="
              pedido?.status_pedido === 'Aguardando Preparo' ||
              pedido?.status_pedido === 'Em preparo'
            "
          >
            Entregar até {{ horarioEntrega }}
          </p>
          <span class="block ml-8 text-neutral-75 text-paragraph-3"
            >#{{ pedido.id }}</span
          >
        </div>
      </q-item-label>
    </q-item-section>
    <q-item-section side top>
      <q-item-label caption>
        <o-badge size="sm" :bg="colorBadge">
          <template v-slot:content>{{ pedido.status_pedido }}</template>
        </o-badge>
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

import OBadge from 'src/components/Badge/OBadge.vue'
import { addMinutes, format } from 'date-fns'

const props = defineProps({
  pedido: {
    type: Object,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
})

const horarioEntrega = ref(null);

const colorBadge = computed(() => {
  if (props.pedido.status_pedido === 'Aguardando Preparo') {
    return '--cor-status-aguardando-preparo'
  } else if (props.pedido.status_pedido === 'Em preparo') {
    return '--cor-status-em-preparo'
  } else if (props.pedido.status_pedido === 'Aguardando Pagamento Mesa') {
    return '--cor-aguardando-pagamento-mesa'
  } else if (
    props.pedido.status_pedido === 'Concluído' ||
    props.pedido.status_pedido === 'Pago'
  ) {
    return '--cor-status-concluido'
  } else if (
    props.pedido.status_pedido === 'Cancelado' ||
    props.pedido.status_pedido === 'Estornado'
  ) {
    return '--cor-status-cancelado'
  } else {
    return '#fff'
  }
})


function setHorarioEntrega(){
  if(!props.pedido.restaurante_read?.tempo_estimado_read?.length) return
  const tempoEstimadoRestaurante = Number(props.pedido.restaurante_read?.tempo_estimado_read[0]?.tempo.replace('minutos', ''));
  const dataAtual = new Date(props.pedido.data_atualizacao)
    const novaDataHora = addMinutes(dataAtual, tempoEstimadoRestaurante )
    const formatoLocal = 'HH:mm'
    const novaDataHoraFormatada = format(novaDataHora, formatoLocal)
    horarioEntrega.value = novaDataHoraFormatada
}

watch(
 () => props.pedido.status_pedido,
 (v) => {
    if(v === 'Aguardando Preparo' || v === 'Em preparo'){
      setHorarioEntrega()
    }
 }


)

onMounted(() => {
  if(props.pedido.status_pedido === 'Aguardando Preparo' || props.pedido.status_pedido === 'Em preparo'){
    setHorarioEntrega()
  }
})



</script>

<style scoped lang="sass">
.card-pedido
  padding: 1rem
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: 4px
  cursor: pointer
  background: rgb(var(--white))
  &:not(:first-child)
    margin-top: .75rem
  &:hover
    border-color: rgba(var(--neutral-100), 1)
    box-shadow: 0px 6px 10px rgba(1, 7, 27, 0.08), 0px 1px 18px rgba(1, 7, 27, 0.06), 0px 3px 5px rgba(1, 7, 27, 0.1)
  &.active
    border-color: rgba(var(--neutral-100), 1)
    box-shadow: 0px 6px 10px rgba(1, 7, 27, 0.08), 0px 1px 18px rgba(1, 7, 27, 0.06), 0px 3px 5px rgba(1, 7, 27, 0.1)
</style>
