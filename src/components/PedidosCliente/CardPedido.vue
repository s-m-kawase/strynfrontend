<template>
  <q-card clickable v-ripple class="card-pedido border border-neutral-30 rounded-md" @click="handleClickCard" flat>
    <div class="p-12 border-b border-b-neutral-30 border-dashed">
      <div class="flex justify-between">
        <div class="col-1">
          <p class="text-neutral-100 text-title-6">{{dia_semana}}</p>
          <span class="text-neutral-75 text-paragraph-3">{{data}} | {{horario}}</span>
        </div>
        <div class="col-2">
            <p class="text-neutral-75 text-paragraph-3">Pedido n° <span>{{num_pedido}}</span></p>
        </div>
      </div>
      
    </div>
    <div class="imgs pt-12 px-12 border-b border-b-neutral-30 border-dashed">
      <div
        class="flex gap-6 flex-nowrap overflow-x-auto snap-x snap-proximity pb-12"
      >
        <q-img
          v-for="n in 5"
          :key="n"
          :class="slide"
          :id="n"
          src="https://cdn.quasar.dev/img/parallax2.jpg"
          class="rounded-md object-cover w-[72px] h-[72px]"
        >
        </q-img>
      </div>
    </div>

    <q-item class="p-12 flex flex-col !mx-0">
      <q-item-section
        class="flex flex-row justify-between items-center text-paragraph-8 "
      >
        <p class="text-neutral-75">Total</p>
        <p class="text-neutral-100">
          <span class="text-neutral-75 text-paragraph-4">R$</span> 136,50
        </p>
      </q-item-section>
      <q-item-section class="!ml-0">
        <OButton size="md" secondary type="button" class="w-full mt-12 text" @click.prevent>
          <span class="text-paragraph-3 !font-normal pointer-events-none">
            Adicionar à sacola novamente
          </span>
        </OButton>
      </q-item-section>
    </q-item>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import OButton from 'src/components/Button/OButton.vue';
const slide = 'snap-start'
const emit = defineEmits(['openModalPedidoCliente'])

const props = defineProps({
  
  dia_semana: {
    type: String,
    default: 'Segunda-feira'
  },
  data: {
    type: String,
    default: '01/01/2021'
  },
  horario: {
    type: String,
    default: '12:00'
  },
  num_pedido: {
    type: String,
    default: '000000'
  }
})

function handleClickCard(event) {
  if (!event.target.closest('.q-btn')) {
      emit('openModalPedidoCliente')
    } else {
      event.stopPropagation(); 
    }
}

</script>

<style lang="scss" scoped></style>
