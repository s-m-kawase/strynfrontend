<template>
  <q-card class="card-cozinha">
    <q-card-section class="!p-16">
      <div class="flex items-center justify-between">
        <h3 class="text-title-11 text-neutral-100">
          Mesa {{ pedido.numero_mesa }}
        </h3>
        <o-badge size="sm" bg="--cor-status-pendente">
          <template v-slot:content>{{ pedido.status_pedido }}</template>
        </o-badge>
      </div>

      <div class="flex items-center mt-12 justify-between">
        <div class="col-1">
          <span class="text-neutral-75 text-caps-3 block">Nome</span>
          <p class="text-paragraph-1 text-neutral-100">
            {{ pedido.cliente_read.cliente?.nome_cliente }}
          </p>
        </div>
        <div class="col-2">
          <span class="text-neutral-75 text-caps-3 block">Pedido</span>
          <p class="text-paragraph-1 text-neutral-100">{{ pedido.id }}</p>
        </div>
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
        v-if="
          pedido.status_pedido === 'Concluído' ||
          pedido.status_pedido === 'Em preparo'
        "
        @click="$emit('atualizar-status', pedido.id, 'Concluído')"
        >Concluir pedido</OButton
      >
      <OButton
        size="lg"
        class="w-full"
        secondary
        v-if="pedido.status_pedido === 'Pago'"
        @click="$emit('atualizar-status', pedido.id, 'Em preparo')"
        >Começar</OButton
      >
    </q-card-actions>
    <template v-if="pedido.itens_read">
      <CardToDo v-for="item in pedido.itens_read" :key="item.id" :item="item" />
    </template>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import OBadge from 'components/Badge/OBadge.vue'
import OButton from 'components/Button/OButton.vue'
import CardToDo from 'components/Cozinha/CardToDo.vue'

const props = defineProps({
  pedido: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['atualizar-status'])
</script>

<style lang="sass" scoped>
.card-cozinha
  // max-width: 200px
  width: 100%
</style>
