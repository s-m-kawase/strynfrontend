<template>
  <div class="p-20">
    <q-tabs
      v-model="tab"
      class="text-teal"
      indicator-color="transparent"
      active-color="primary"
    >
      <q-tab
        class="tab-personalizada text-paragraph-2"
        dense
        no-caps
        inline-label
        name="Pedido 1"
        label="Pedido 1"
      />
      <q-tab
        class="tab-personalizada text-paragraph-2"
        dense
        no-caps
        inline-label
        name="Pedido 1"
        label="Pedido 1"
      />
      <q-tab
        class="tab-personalizada text-paragraph-2"
        dense
        no-caps
        inline-label
        name="Pedido 1"
        label="Pedido 1"
      />
    </q-tabs>

    <div class="time mt-12">
      <div class="time-header">
        <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
        <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
      </div>
      <div class="time-content">
        <p
          class="text-neutral-80 text-paragraph-1 mt-4 inline-flex items-center"
        >
          14:00 -14:15
          <span class="text-paragraph-4 block text-neutral-60 mx-4"
            >&#9632;</span
          >15min
        </p>
        <q-linear-progress
          :value="progress"
          color="progress-bar"
          class="rounded-md mt-12"
        />
        <OButton
          size="md"
          secondary
          type="button"
          class="w-full mt-12"
          to="/cliente"
        >
          <span class="text-paragraph-3 !font-normal">
            Ver cardápio completo
          </span>
        </OButton>
      </div>
    </div>

    <div class="card-mesa mt-12">
      <div class="flex items-center justify-between">
        <div class="col-1">
          <p class="text-neutral-75 text-paragraph-4">Você está na mesa</p>
          <p class="text-neutral-80 text-paragraph-1 inline-flex items-center">
            01
          </p>
        </div>
        <div class="col-2">
          <OButton tertiary size="md">
            <span class="text-paragraph-3 !font-normal"> Trocar </span>
          </OButton>
        </div>
      </div>
    </div>

    <CardDetalhesPedido class="mt-12" />
    <CardResumoValores class="mt-6" />
    <CardPagamento class="mt-6" />
    <div class="btn-container mt-12 flex justify-center">
      <OButton size="md" tertiary type="button">
        <span class="text-paragraph-3 !font-normal text-alert-error">
          Cancelar Pedido
        </span>
      </OButton>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import CardPagamento from 'src/components/Card/CardPagamento.vue'
import CardDetalhesPedido from './CardDetalhesPedido.vue'
import CardResumoValores from 'src/components/Card/CardResumoValores.vue'

// const  {modalSelecaoMesa } = inject('modalSelecaoMesa')

const progress = ref(0.5)

// function handleClickModalMesa() {
//   modalSelecaoMesa.open()
// }
</script>

<style lang="sass" scoped>
.time
  display: flex
  flex-direction: column
  padding: .75rem
  background: #fff
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  &-header
    display: flex
    justify-content: space-between
    align-items: center

.card-mesa
  background-color: rgba(var(--white), 1)
  padding: .75rem
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem


.tab-personalizada
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  background-color: rgba(var(--white), 1)
  color: rgba(var(--neutral-100), 1)
  height: 2rem
  min-height: auto !important
  & + .tab-personalizada
    margin-left: .5rem


.active-tab
  color: rgba(var(--primary), 1)
  border-color: rgba(var(--primary-100), 1)
</style>
