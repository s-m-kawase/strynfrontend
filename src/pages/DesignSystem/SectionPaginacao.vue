<template>
  <q-card class="p-16 w-full">
    <section class="flex flex-col gap-8 w-full">
      <div class="flex items-center justify-between">
        <h1 class="text-title-2 mb-18">Paginacao</h1>

        <o-button secondary type="a" href="#" target="_blank"
          >QDocs
          <q-icon class="!text-20" name="sym_r_arrow_outward"></q-icon>
        </o-button>
      </div>
      <o-pagination v-model="current" :max="5" direction-links />
      <!-- <section>Em Breve</section> -->

      <syntax-highlight :code="code"></syntax-highlight>
    </section>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import oButton from 'src/components/Button/OButton.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'

const code = ``

const current = ref(3)
</script>

<style lang="sass"></style>
import { ref } from 'vue'import oButton from 'src/components/Button/OButton.vue'
