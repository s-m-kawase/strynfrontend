<template>
  <q-dialog
    transition-show="slide-up"
    transition-hide="slide-down"
    transition-duration="250"
    :model-value="state.open"
    :seamless="false"
    :full-width="true"
    position="bottom"
    class="h-full"
    @update:model-value="close()"
  >
    <q-card
      class="rounded-s-xl pt-4 px-20 h-[75vh]"
      v-touch-pan.vertical.prevent.mouse="handlePan"
    >
      <span class="w-24 h-6 bg-neutral-30 rounded-md mx-auto block"></span>
      <div class="titulo pt-24">
        <h3 class="text-title-5">Selecione a mesa</h3>
      </div>
      <div class="mt-12">
        <q-item
          clickable
          v-ripple
          class="!px-0 border-b border-neutral-30"
          v-for="mesa in state.data.mesas"
          :key="mesa.id"
        >
          <o-radio
            left-label
            size="sm"
            :val="mesa.numero"
            v-model="mesa_selecionada"
            :label="mesa.nome"
            class="justify-between w-full"
            @update:model-value="
              emit('update:mesa_selecionada', mesa_selecionada)
            "
          ></o-radio>
        </q-item>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, inject } from 'vue'
import ORadio from 'src/components/Radio/ORadio.vue'

const info = ref(null)
const panning = ref(false)

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const mesa_selecionada = ref(null)

const emit = defineEmits(['update:mesa_selecionada'])

function handlePan({ evt, ...newInfo }) {
  info.value = newInfo

  if (newInfo.isFirst) {
    panning.value = true
  } else if (newInfo.isFinal) {
    panning.value = false
    const direction = newInfo.direction
    if (direction === 'down') {
      props.close()
    }
  }
}
</script>

<style lang="scss" scoped>
.q-dialog__inner {
  width: 100%;
  height: 100%;
  border-radius: 0;
  background-color: #f8f9fa;
}

.my-dialog-content {
  display: none !important;
}
</style>
