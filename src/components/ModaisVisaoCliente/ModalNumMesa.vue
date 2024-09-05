<template>
  <q-dialog ref="dialogRef">
    <q-card class="q-dialog-plugin dark:bg-d-neutral-10">
      <header
        class="flex items-center py-16 px-24 text-title-4 text-white"
        :style="{ background: backgroundHeader }"
      >
        {{ title }}
      </header>

      <div class="p-24 flex flex-col justify-between min-h-160">
        <p
          class="text-paragraph-2 text-neutral-100/80 dark:text-white/70"
          v-html="text"
        ></p>
        <div class="flex items-center">
          <o-input
            size="lg"
            type="number"
            name="num_mesa"
            class="w-full"
            :model-value="mesa"
            @update:model-value="(value) => $emit('update:mesa', value)"
          />
        </div>

        <div class="flex items-center justify-end gap-8 mt-24">
          <OButton
            size="md"
            secondary
            @click="onDialogCancel"
            class="dark:bg-d-neutral-40 dark:!border-transparent !px-14"
          >
            Cancelar
          </OButton>
          <OButton
            size="md"
            primary
            @click="onDialogOK"
            class="!px-14"
            :style="{ background: buttonConfirmColor }"
          >
            Confirmar
          </OButton>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { useDialogPluginComponent } from 'quasar'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'

const { dialogRef, onDialogOK, onDialogCancel } = useDialogPluginComponent()

const props = defineProps({
  title: String,
  text: String,
  backgroundHeader: {
    type: String,
    default: 'rgba(var(--primary-pure),1)',
  },
  buttonConfirmColor: {
    type: String,
    default: 'rgba(var(--primary-pure),1)',
  },
})

defineEmits([...useDialogPluginComponent.emits])
</script>
