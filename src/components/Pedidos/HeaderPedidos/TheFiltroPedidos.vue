<template>
  <div class="grid grid-cols-4 mt-32 gap-16">
    <o-input
      class="w-full"
      size="lg"
      placeholder="Número do pedido"
      type="text"
      required
      name="numero_pedido"
      maxlength="50"
    />
    <o-select
      v-model="modelSingle"
      :options="options"
      size="lg"
      behavior="menu"
      label="Status do pedido"
    >
    </o-select>
    <o-input
      class="w-full"
      label="De"
      size="lg"
      v-model="dateValue"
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
              <q-date v-model="dateValue" mask="YYYY-MM-DD">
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
      class="w-full"
      label="Até"
      size="lg"
      v-model="dateValue"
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
              <q-date v-model="dateValue" mask="YYYY-MM-DD">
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
  <q-card-actions class="px-0 mt-16">
    <OButton size="lg" primary type="submit" class="!text-14 !px-28 !py-14"
      >Consultar</OButton
    >
    <OButton size="lg" secondary class="!text-14 !px-28 !py-14">
      Mais filtros</OButton
    >

    <OButton size="lg" tertiary class="!text-14 !px-28 !py-14"
      >Exportar pedidos</OButton
    >
  </q-card-actions>
</template>

<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import OButton from 'src/components/Button/OButton.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import OInput from 'src/components/Input/OInput.vue'

const options = ['Todos', 'Concluído', 'Cancelado']

const modelSingle = ref('Todos')
</script>
