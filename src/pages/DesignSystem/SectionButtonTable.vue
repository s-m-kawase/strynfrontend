<template>
  <q-card class="p-16 w-full">
    <section class="flex flex-col gap-8 w-full">
      <div class="flex items-center justify-between">
        <h1 class="text-title-2 mb-18">Botões de Tabela</h1>

        <OButton
          type="a"
          href="https://quasar.dev/vue-components/button-toggle"
          target="_blank"
          icon-right="svguse:/icons.svg#arrow_rounded_up"
          >QDocs
        </OButton>
      </div>

      <o-button-table
        size="sm"
        toggle-color="primary"
        toggle-text-color="white"
        text-color="neutral-60"
        v-model="model"
      ></o-button-table>
      <syntax-highlight :code="code"></syntax-highlight>
    </section>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OButton from 'src/components/Button/OButton.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'

const model = ref(false)

const code = `

  <o-button-table
    size="sm"
    toggle-color="primary"
    toggle-text-color="white"
    text-color="neutral-60">
  </o-button-table>`
</script>

<style lang="sass"></style>
