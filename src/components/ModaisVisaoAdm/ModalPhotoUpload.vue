<template>
  <q-dialog
    :model-value="state.open"
  >
    <q-card class="q-dialog-plugin dark:bg-d-neutral-10">
      <header
        class="flex items-center bg-primary-pure py-16 px-24 text-title-4 text-white"
      >
        Alterar avatar
      </header>

      <div class="p-24 flex flex-col justify-between min-h-160">
        <p
          class="text-paragraph-2 text-neutral-100/80 dark:text-white/70"
          v-html="text"
        ></p>

        <div class="flex items-center justify-end gap-8 mt-48">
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
          
          >
            Confirmar
          </OButton>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup>
import {ref,  inject} from 'vue'
import OButton from 'src/components/Button/OButton.vue'


const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const { modalPhotoUpload } = inject('modalPhotoUpload')


function onDialogCancel() {
  props.close()
}


function onDialogOK() {
  props.close()
}
</script>
