<template>
  <q-card class="card-cozinha" flat>
    <q-card-section class="!p-16 rounded-t-md" :style="{backgroundColor: `rgba(var(${colorBadge}), 1)`}">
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
          <p class="text-paragraph-1 text-white text-right">
            #{{ pedido.id }}
          </p>
        </div>
      </div>

      <div class="flex items-center justify-between mt-12">
        <h3 class="text-title-11 text-white">
          Mesa {{ pedido.numero_mesa }}
        </h3>
        <o-badge size="sm" :bg="colorBadge" :isCozinha="true">
          <template v-slot:content>{{ pedido.status_pedido }}</template>
        </o-badge>
      </div>
      <div class=" mt-12">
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
    <CardToDo :itens_pedido="pedido.itens_read" class="rounded-b-md" />
  </q-card>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import OBadge from 'components/Badge/OBadge.vue'
import OButton from 'components/Button/OButton.vue'
import CardToDo from 'components/Cozinha/CardToDo.vue'
import { debounce } from 'quasar'


const props = defineProps({
  pedido: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['atualizar-status'])


watch(
 () => props.pedido.status_pedido,
 (v) => {
  if(v === 'Aguardando Preparo') {
    console.log('Aguardando Preparo');
  }
 }

)

const colorBadge = computed(() => {
  if (props.pedido.status_pedido === 'Aguardando Preparo') {
    return '--cor-status-aguardando-preparo'
  } else if (props.pedido.status_pedido === 'Em preparo') {
    return '--cor-status-em-preparo'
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
</script>

<style lang="sass" scoped>

.title-section
  color: rgba(255, 255, 255, 0.80)
.card-cozinha
  // max-width: 200px
  width: 100%
</style>
