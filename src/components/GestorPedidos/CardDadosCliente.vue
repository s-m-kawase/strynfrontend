<template>
  <q-card class="card-cliente card" flat>
    <div class="card-cliente-header border-b border-b-neutral-30 border-dashed">
      <h3 class="text-neutral-100 text-title-6">Cliente</h3>
    </div>
    <div class="card-cliente-content">
      <div class="flex items-center">
        <h3 class="text-paragraph-1 text-neutral-100">{{cliente ? cliente?.nome_cliente : 'Anônimo' }}</h3>
        <span
          class="block text-primary-pure ml-12 text-paragraph-8"
          v-if="false"
          >Cliente novo!</span
        >

      </div>
      <p class="text-paragraph-2 text-neutral-100 mt-8">
        {{ cliente?.celular }}
      </p>
    </div>
  </q-card>
</template>

<script setup>
const props = defineProps({
  cliente:{
    type: Object,
    required: true
  }

})
</script>

<style lang="sass" scoped>
.card-cliente
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem

  &-content
    padding: .75rem
</style>
