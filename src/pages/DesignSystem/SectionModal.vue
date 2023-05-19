<template>
  <q-card class="p-16 w-full">
    <section class="flex flex-col gap-8 w-full">
      <div class="flex items-center justify-between">
        <h1 class="text-title-2 mb-18">Modal</h1>

        <o-button
          secondary
          type="a"
          href="https://quasar.dev/quasar-plugins/dialog#introduction"
          target="_blank"
          >QDocs
          <q-icon class="!text-20" name="sym_r_arrow_outward"></q-icon>
        </o-button>
      </div>
      <o-button primary type="a" @click="modal.dialogRef.show()"
        >Open
      </o-button>

      <!-- <q-dialog ref="dialogRef" @hide="onDialogHide">
      <q-card class="q-dialog-plugin p-32">
        <p>Modalzin</p>
        <q-card-actions align="right">
          <q-btn color="primary" label="OK" @click="onOKClick" />
          <q-btn
            color="primary"
            label="Cancel"
            @click="onDialogCancel"
          />
        </q-card-actions>
      </q-card>
    </q-dialog> -->

      <o-modal ref="modal" @hide="fechou">
        <o-card class="modal-content q-dialog-plugin">
          <div class="px-24">
            <div class="header-modal">
              <h1 class="text-title-3">Modal</h1>
              <button
                type="button"
                class="cursor-pointer"
                @click="modal.dialogRef.hide()"
              >
                <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
              </button>
            </div>
          </div>
        </o-card>
      </o-modal>

      <syntax-highlight :code="code"></syntax-highlight>
    </section>
  </q-card>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import oButton from 'src/components/Button/OButton.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'

const props = defineProps(['title', 'code'])

const modal = ref(null)

defineExpose(modal)

// const useConsole = (condicional) => {
//   const isOpen = ref(false)
//   isOpen.value = condicional
//   return {
//     isOpen,
//   }
// }

// const { isOpen } = useConsole(true)

// console.log(isOpen.value)

const fechou = () => {}

const code = `
  <o-modal ref="modal" @hide="fechou">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">Modal</h1>
            <button
              type="button"
              class="cursor-pointer"
              @click="modal.dialogRef.hide()"
              >
                <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
            </button>
        </div>
      </div>
      <!-- Restante do conteudo -->
    </o-card>
  </o-modal>
`
</script>
