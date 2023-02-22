<template>
  <q-form ref="form">
    <HeaderComplemento
      title="Selecione o ponto da carne"
      :number="10"
      options="Obrigatório"
    />
    <section class="flex flex-col divide-y">
      <ItemListaComplemento
        :model-value="model"
        @update:model-value="updateModelValue"
        value="1"
        title="1° Ao ponto"
        type="multiple"
      />
    </section>
    <!-- <ItemListaCompĺemento
      :model-value="model"
      @update:model-value="(value) => (model = value)"
      value="2"
      title="1° Mal passada"
      type="single"
    /> -->
  </q-form>
</template>

<script setup>
import { ref, watch } from 'vue'
import HeaderComplemento from 'src/components/Header/HeaderComplemento.vue'
import ItemListaComplemento from 'src/components/VisaoCliente/ItemListaComplemento.vue'

const model = ref(0)

const form = ref(Element)

function updateModelValue(value) {
  console.log('chegou aqui', value)
  model.value = value
}

watch(
  () => model,
  (v) => {
    const a = form.value
  },
  { deep: true }
)
</script>

<style lang="sass" scoped></style>
