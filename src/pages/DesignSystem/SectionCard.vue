<template>
  <q-card class="p-16 w-full">
    <section class="flex flex-col gap-8 w-full">
      <div class="flex flex-col">
        <h1 class="text-title-2 mb-18">Card com titulo</h1>
        <div class="grid grid-cols-2 gap-16 max-w-[600px]">
          <o-card class="min-h-[250px]"></o-card>
          <base-card-dashed class="min-h-[250px]"></base-card-dashed>
        </div>

        <syntax-highlight :code="code"></syntax-highlight>
      </div>
    </section>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import OCard from 'src/components/Card/BaseCard.vue'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'

const code = ``
</script>
