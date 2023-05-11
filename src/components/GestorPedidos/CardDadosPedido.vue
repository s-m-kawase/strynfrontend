<template>
  <q-card class="card-dados_pedido card" flat>
    <div
      class="card-dados_pedido-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Pedido #{{ num_pedido }}</h3>

      <o-badge size="sm" :badge="false" bg="--cor-status-pendente">
        <template v-slot:content>{{ status_pedido }}</template>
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
