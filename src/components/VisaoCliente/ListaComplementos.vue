<template>
  <HeaderComplemento
    :title="grupo_complemento.nome"
    :number="grupo_complemento.quantidade_maxima"
    :options="grupo_complemento.obrigatoriedade ? 'Obrigatório' : 'Opcional'"
  />

  <section class="flex flex-col divide-y">
    <ItemListaComplemento
      :model-value="quantityComplement"
      @update:model-value="updateQuantityComplement"
      v-for="complemento in grupo_complemento.complemento_read"
      :key="complemento.id"
      :value="1"
      :title="complemento.nome"
      :img="complemento.foto"
      :price="complemento.preco"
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
</template>

<script setup>
import { ref, watch } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'
import HeaderComplemento from 'src/components/Header/HeaderComplemento.vue'
import ItemListaComplemento from 'src/components/VisaoCliente/ItemListaComplemento.vue'
import InputNumberCliente from 'src/components/Input/InputNumberCliente.vue'
const { FMoney } = GLOBAL
const quantityComplement = ref(0)

function updateQuantityComplement(value) {
  console.log('chegou aqui', value)
  quantityComplement.value = value
}

const props = defineProps({
  grupo_complemento: Object,
  form: undefined,
})

console.log(props.grupo_complemento.complemento_read)

watch(
  () => quantityComplement,
  (v) => {
    const a = props.form
  },
  { deep: true }
)
</script>

<style lang="sass" scoped></style>
