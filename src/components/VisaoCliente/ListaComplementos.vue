<template>
  <q-form ref="form">
    <HeaderComplemento
      :title="grupo_complemento.nome"
      :number="grupo_complemento.quantidade_maxima"
      :options="grupo_complemento.obrigatoriedade ? 'Obrigatório' : 'Opcional'"
    />
    <section class="flex flex-col divide-y">
      <ItemListaComplemento
        :model-value="model"
        @update:model-value="updateModelValue"
        v-for="complemento in grupo_complemento.complemento_read"
        :key="complemento.id"
        :value="1"
        :title="complemento.nome"
        :img="complemento.foto"
        :preco="complemento.preco"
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

const props = defineProps(['grupo_complemento'])

console.log(props.grupo_complemento)
watch(
  () => model,
  (v) => {
    const a = form.value
  },
  { deep: true }
)
</script>

<style lang="sass" scoped></style>
