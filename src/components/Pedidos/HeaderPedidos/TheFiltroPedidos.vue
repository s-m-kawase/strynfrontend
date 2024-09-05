<template>
  <div class="grid grid-cols-4 mt-32 gap-16">
    <o-input
      class="w-full md:col-span-4"
      size="lg"
      label="Número do pedido"
      type="text"
      required
      name="numero_pedido"
      maxlength="50"
      v-model="pedidosFilter.search"
    />
    <o-select
      class="md:col-span-4"
      v-model="pedidosFilter.status_pedido"
      :options="optionsStatusPedido"
      size="lg"
      emit-value
      map-options
      behavior="menu"
      label="Status do pedido"
      :dropdown-icon="`img: ${arrowSelect}`"
    >
    </o-select>
    <o-input
      class="w-full md:col-span-4"
      label="De"
      size="lg"
      v-model="pedidosFilter.data_inicial"
      type="date"
      mask="DD-MM-YYYY"
      append-size="32px"
    >
      <template v-slot:append>
        <o-button rounded>
          <q-icon name="sym_r_calendar_today" class="cursor-pointer">
            <q-popup-proxy
              cover
              transition-show="scale"
              transition-hide="scale"
            >
              <q-date v-model="pedidosFilter.data_inicial" mask="YYYY-MM-DD">
                <div class="row items-center justify-end">
                  <o-button v-close-popup label="Close" color="primary" flat />
                </div>
              </q-date>
            </q-popup-proxy>
          </q-icon>
        </o-button>
      </template>
    </o-input>
    <o-input
      class="w-full md:col-span-4"
      label="Até"
      size="lg"
      v-model="pedidosFilter.data_final"
      type="date"
      mask="DD-MM-YYYY"
      append-size="32px"
    >
      <template v-slot:append>
        <o-button rounded>
          <q-icon name="sym_r_calendar_today" class="cursor-pointer">
            <q-popup-proxy
              cover
              transition-show="scale"
              transition-hide="scale"
            >
              <q-date v-model="pedidosFilter.data_final" mask="YYYY-MM-DD">
                <div class="row items-center justify-end">
                  <o-button v-close-popup label="Close" color="primary" flat />
                </div>
              </q-date>
            </q-popup-proxy>
          </q-icon>
        </o-button>
      </template>
    </o-input>
  </div>

  <div class="flex md:flex-col gap-8 mt-16">
    <OButton
      size="lg"
      primary
      type="submit"
      @click="()=> $emit('buscar-pedidos')"
      class="md:w-full !text-14 !px-28 !py-14"
      >Consultar</OButton
    >
    <!-- <OButton size="lg" secondary class="md:w-full !text-14 !px-28 !py-14">
      Mais filtros</OButton
    > -->

    <OButton
      size="lg"
      tertiary
      class="md:w-full !text-14 !px-28 !py-14"
      @click="$emit('exportar')"
      >Exportar pedidos</OButton
    >
    <OButton
      @click="$emit('limpar-filtros')"
      size="lg"
      tertiary
      class="md:w-full !text-14 !px-28 !py-14"
      >Limpar filtros</OButton
    >
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { exportFile, useQuasar } from 'quasar'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import OInput from 'src/components/Input/OInput.vue'
import { usePedidosStore } from 'src/stores/pedidos/pedidos.store'
import arrowSelect from 'src/assets/img/arrow.svg'

const { optionsStatusPedido, pedidosFilter } = storeToRefs(usePedidosStore())

const emits = ['exportar', 'buscar-pedidos', 'limpar-filtros']
const modelSingle = ref('Todos')
</script>
