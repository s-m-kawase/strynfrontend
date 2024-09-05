<template>
  <q-card class="card-dados_pedido card" flat>
    <div
      class="card-dados_pedido-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Pedido #{{ num_pedido }}</h3>

      <o-badge size="sm" :badge="false" :bg="colorBadge">
        <template v-slot:content>{{ textoStatus }}</template>
      </o-badge>
    </div>
    <div class="card-dados_pedido-content">
      <div class="flex items-center">
        <h3 class="text-paragraph-2 text-neutral-100">
          Horário {{ horario_pedido }}
        </h3>
      </div>
    </div>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'
import OBadge from 'src/components/Badge/OBadge.vue'

const props = defineProps({
  horario_pedido: {
    type: String,
    required: true,
  },
  num_pedido: {
    type: [String, Number],
    required: true,
  },
  status_pedido: {
    type: String,
    required: true,
  },
})

const colorBadge = computed(() => {
  if (props.status_pedido === 'Aguardando Preparo') {
    return '--cor-status-aguardando-preparo'
  } else if (
    props.status_pedido === 'Em preparo' ||
    props.status_pedido === 'Pago'
  ) {
    return '--cor-status-em-preparo'
  } else if (props.status_pedido === 'Aguardando Pagamento Mesa') {
    return '--cor-aguardando-pagamento-mesa'
  } else if (props.status_pedido === 'Concluído') {
    return '--cor-status-concluido'
  } else if (
    props.status_pedido === 'Cancelado' ||
    props.status_pedido === 'Estornado'
  ) {
    return '--cor-status-cancelado'
  } else {
    return '#fff'
  }
})

const textoStatus = computed(() => {
  if (props.status_pedido === 'Aguardando Pagamento Mesa') {
    return 'Aguardando Preparo'
  } else if (props.status_pedido === 'Pago') {
    return 'Em preparo'
  } else {
    return props.status_pedido
  }
})
</script>

<style lang="sass" scoped>
.card-dados_pedido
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
</style>
