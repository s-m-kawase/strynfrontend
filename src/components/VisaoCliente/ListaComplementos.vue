<template>
  <HeaderComplemento
    :title="grupo_complemento.nome"
    :number="grupo_complemento.quantidade_maxima"
    :options="grupo_complemento.obrigatoriedade ? 'Obrigatório' : 'Opcional'"
  />

  <section class="flex flex-col divide-y">
    <ListaComplementoItem
      v-for="complemento in grupo_complemento.complemento_read"
      :model-value="complemento.qnt"
      :key="complemento.id"
      :value="1"
      :title="complemento.nome"
      :img="complemento.foto"
      :price="complemento.preco"
      :model="complemento.model"
      type="multiple"
      @update:model-value="(qnt) => handleClickItem({qnt, complemento_read_ID: complemento.id, preco: complemento.preco})"
      :quantidade-maxima="qntMaxima"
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
import { ref, watch, computed } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'
import HeaderComplemento from 'src/components/Header/HeaderComplemento.vue'
import ListaComplementoItem from 'src/components/VisaoCliente/ListaComplementoItem.vue'

const { FMoney } = GLOBAL
const emit = defineEmits(['update:model-value'])

const props = defineProps({ grupo_complemento: Object, form: undefined })

const qntMaxima = computed(() => {
  return props.grupo_complemento.quantidade_maxima 
  // subtraçao
  // da quantidade adicionada 
  // com a quantidade maxima do complemento 
  // com quantidade maxima  do grupo 
  // com quantidade total adicionada


})


function handleClickItem({qnt, complemento_read_ID,preco}) {
  emit('update:model-value', {qnt, complemento_read_ID, preco})
  
}

</script>

<style lang="sass" scoped></style>
