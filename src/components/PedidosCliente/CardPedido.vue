<template>
  <q-card
    clickable
    v-ripple
    class="card-pedido border border-neutral-30 rounded-md"
    @click="handleClickCard"
    flat
  >
    <div class="p-12 border-b border-b-neutral-30 border-dashed">
      <div class="flex justify-between">
        <div class="col-1">
          <p class="text-neutral-100 text-title-6 capitalize">
            {{ dia_semana }}
          </p>
          <span class="text-neutral-75 text-paragraph-3"
            >{{ data }} | {{ horario }}</span
          >
        </div>
        <div class="col-2">
          <p class="text-neutral-75 text-paragraph-3">
            Pedido n° <span>{{ pedido_mes.id }}</span>
          </p>
        </div>
      </div>
    </div>
    <div class="imgs pt-12 px-12 border-b border-b-neutral-30 border-dashed">
      <div
        class="flex gap-6 flex-nowrap overflow-x-auto snap-x snap-proximity pb-12"
      >
        <Carousel v-bind="settings">
          <Slide v-for="item in fotosDosItensPedido" :key="item.id">
            <q-img
              v-if="item.foto"
              :class="slide"
              :id="item.id"
              :src="item.foto"
              class="rounded-md object-cover min-w-[72px] w-full h-[72px]"
            >
            </q-img>
          </Slide>
        </Carousel>
      </div>
    </div>

    <q-item class="p-12 flex flex-col !mx-0">
      <q-item-section
        class="flex flex-row justify-between items-center text-paragraph-8"
      >
        <p class="text-neutral-75">Total</p>
        <p class="text-neutral-100">
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ FMoney(pedido_mes.total) }}
        </p>
      </q-item-section>
      <q-item-section class="!ml-0" v-if="false">
        <OButton
          size="md"
          secondary
          type="button"
          class="w-full mt-12 text"
          @click.prevent
        >
          <span class="text-paragraph-3 !font-normal pointer-events-none">
            Adicionar à sacola novamente
          </span>
        </OButton>
      </q-item-section>
    </q-item>
  </q-card>
</template>

<script setup>
import { ref, computed } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import GLOBAL from 'utils/GLOBAL'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const { FMoney } = GLOBAL
const slide = 'snap-start'
const emit = defineEmits(['openModalPedidoCliente'])

const props = defineProps({
  pedido_mes: {
    type: Object,
    default: () => {},
  },
})

const dia_semana = computed(() => {
  if (!props.pedido_mes) return
  const data = new Date(props.pedido_mes.data_criacao)
  const dia_semana = data.toLocaleDateString('pt-BR', { weekday: 'long' })
  return dia_semana
})

const data = computed(() => {
  if (!props.pedido_mes) return
  const data = new Date(props.pedido_mes.data_criacao)
  const data_formatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  return data_formatada
})

const horario = computed(() => {
  if (!props.pedido_mes) return
  const data = new Date(props.pedido_mes.data_criacao)
  const horario = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return horario
})

function handleClickCard(event) {
  if (!event.target.closest('.q-btn')) {
    emit('openModalPedidoCliente')
  } else {
    event.stopPropagation()
  }
}

const setFoto = (imgPath) => {
  const urlBackend = process.env.API_URL.replace('/api/', '')
  if (imgPath) {
    return process.env.DEV ? `${urlBackend}${imgPath}` : imgPath
  } else {
    return imgPlaceholder
  }
}

const fotosDosItensPedido = computed(() => {
  if (!props.pedido_mes) return
  return props.pedido_mes.itens_read.map((item, index) => {
    return {
      id: index,
      foto: setFoto(item.foto_item),
    }
  })
})

const settings = {
  itemsToShow: fotosDosItensPedido.value.length,
  snapAlign: 'center',
  showArrows: false,


  breakpoints: {
    300: {
      itemsToShow: fotosDosItensPedido.value.length,
    },

    // 700px and up
    599: {
      itemsToShow: fotosDosItensPedido.value.length,
      snapAlign: 'start',
    },
    // 1024 and up
    1023: {
      itemsToShow: fotosDosItensPedido.value.length,
      snapAlign: 'start',
    },
    1439: {
      itemsToShow: fotosDosItensPedido.value.length,
      snapAlign: 'start',
    },
    2000: {
      itemsToShow: fotosDosItensPedido.value.length,
      snapAlign: 'start',
    },
  },
}
</script>

<style lang="scss" scoped></style>
