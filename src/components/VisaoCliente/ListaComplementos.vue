<template>
  <q-form>
    <HeaderComplemento
      title="Selecione o ponto da carne"
      :number="10"
      options="Obrigatório"
    />
    <ItemListaCompĺemento
      :model-value="model"
      @update:model-value="updateModelValue"
      value="1"
      title="1° Ao ponto"
      type="multiple"
    />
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
import { ref } from 'vue'
import HeaderComplemento from 'src/components/Header/HeaderComplemento.vue'
import ItemListaCompĺemento from 'src/components/VisaoCliente/ItemListaCompĺemento.vue'

const model = ref(0)

function updateModelValue(value) {
  console.log('chegou aqui', value)
  model.value = value
}
</script>

<style lang="sass" scoped></style>
