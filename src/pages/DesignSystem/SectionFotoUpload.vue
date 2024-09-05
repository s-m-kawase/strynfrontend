<template>
  <q-card class="p-16 w-full">
    <section class="flex flex-col gap-8 w-full">
      <div class="flex items-center justify-between">
        <h1 class="text-title-2 mb-18">Upload de foto</h1>

        <o-button
          secondary
          type="a"
          href="https://quasar.dev/vue-components/input#introduction"
          target="_blank"
          >QDocs
          <q-icon class="!text-20" name="sym_r_arrow_outward"></q-icon>
        </o-button>
      </div>
      <base-card-dashed class="w-[256px] h-[237px]">
        <o-foto-upload />
      </base-card-dashed>

      <syntax-highlight :code="code"></syntax-highlight>
    </section>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import oButton from 'src/components/Button/OButton.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'

const code = `
  <base-card-dashed class="w-[256px] h-[237px]">
    <o-foto-upload />
  </base-card-dashed>
`
</script>

<style lang="sass"></style>
