<template>
  <o-select
    v-model="selectCategoria"
    :options="options"
    size="lg"
    behavior="menu"
    label="Categoria*"
    :clearable="true"
    class="bg-transparent"
    ref="select"
  ></o-select>
  <o-input
    class="w-full mt-32"
    label="Nome do prato*"
    size="lg"
    v-model="inputNomedoPrato"
    placeholder="Novo item ao cardápio"
    type="text"
    required
    name="nome_prato"
  >
  </o-input>
  <o-input
    class="w-full mt-32"
    label="Descrição"
    size="lg"
    v-model="inputDescricaoPrato"
    type="textarea"
    name="descricao_prato"
    placeholder="Descreva seu item"
  ></o-input>
  <o-input
    class="w-full mt-32"
    label="Preço*"
    size="lg"
    v-model="inputPrecodoPrato"
    placeholder="R$"
    type="text"
    required
    name="preco_prato"
  >
  </o-input>
  <o-input
    class="w-full mt-32"
    label="Código "
    size="lg"
    v-model="inputPrecodoPrato"
    placeholder="Digite o código do item"
    type="text"
    required
    name="codigo_prato"
  >
  </o-input>
</template>

<script setup>
import { ref } from 'vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
</script>
