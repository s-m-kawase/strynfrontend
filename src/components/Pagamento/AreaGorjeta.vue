<template>
  <q-card class="card-cupom" flat>
    <q-card-section
      class="card-cupom-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Quer adicionar um valor para Gorjeta?</h3>
    </q-card-section>
    <div class="card-cupom-content">
      <div class="card-cupom-content-wrapper">

        <o-input
          size="md"
          type="text"
          name="taxa_atendimento"
          color="primary"
          placeholder="R$"
          reverse-fill-mask
          mask="###.###.###.###.###,##"
          :model-value="taxa_atendimento"
          @update:model-value="(value) => {
             $emit('update:gorjeta', value)
             adicionarGorjeta()
          }"
        />

        <!-- <OButton
          primary
          size="md"
          type="button"
          class="w-full"
          :disabled="!taxa_atendimento"
          :loading="loading"
          @click="$emit('adicionar-gorjeta')"
        >
          <span class="text-paragraph-3 !font-normal"> Adicionar</span>
        </OButton> -->
        
      </div>
    </div>
  </q-card>
</template>

<script setup>
import { inject, onMounted, watch } from 'vue'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'

const sacola = inject('sacola')

const props = defineProps({

  taxa_atendimento: {
    type: [String, Number],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['update:gorjeta', 'adicionar-gorjeta'])

const adicionarGorjeta = () => {
  setTimeout(()=> emits('adicionar-gorjeta'), 300)
}

// onMounted(() => {
//   adicionarGorjeta()
// })

</script>

<style scoped lang="sass">
.card-cupom
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem
    &-wrapper
      display: grid
      grid-template-columns: 1fr 
      gap: .375rem
</style>
