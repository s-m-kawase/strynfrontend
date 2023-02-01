<template>
  <div class="detalhes-grid border-b border-neutral-30">
    <div class="col-span-8 sm:col-span-full">
      <o-select
        :model-value="categoria"
        @update:model-value="(value) => emit('update:categoria', value)"
        :options="categorias"
        option-value="id"
        option-label="nome"
        size="lg"
        behavior="menu"
        label="Categorias*"
        :rules="[ruleSelect]"
        :reactive-rules="true"
      ></o-select>

      <o-input
        class="w-full mt-32"
        label="Nome do prato*"
        size="lg"
        placeholder="Novo item ao cardápio"
        type="text"
        required
        name="nome_prato"
        counter
        maxlength="90"
        :model-value="nome"
        @update:model-value="(value) => emit('update:nome', value)"
      >
      </o-input>
      <o-input
        class="w-full mt-32"
        label="Preço*"
        size="lg"
        placeholder="R$"
        type="text"
        required
        name="preco_prato"
        counter
        maxlength="1000"
        :model-value="preco"
        @update:model-value="(value) => emit('update:preco', value)"
      >
      </o-input>
      <o-input
        class="w-full mt-32"
        label="Descrição"
        size="lg"
        type="textarea"
        name="descricao_prato"
        placeholder="Descreva seu item"
        counter
        maxlength="90"
        :model-value="descricao"
        @update:model-value="(value) => emit('update:descricao', value)"
      ></o-input>

      <o-input
        class="w-full mt-32"
        label="Código "
        size="lg"
        placeholder="Digite o código do item"
        type="text"
        required
        name="codigo_prato"
        counter
        maxlength="60"
        :model-value="codigo_item"
        @update:model-value="(value) => emit('update:codigo_item', value)"
      >
      </o-input>
    </div>
    <div class="col-span-4 sm:col-span-full">
      <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
      <p class="text-paragraph-3 text-neutral-80 !font-light">
        Aparece na listagem e no detalhe do prato.
      </p>
      <base-card-dashed class="w-full h-[237px] mt-12">
        <o-foto-upload @imageUrl="getFoto" />
      </base-card-dashed>
    </div>
  </div>
  <section class="p-24">
    <h3 class="text-title-4 text-neutral-100 !font-light">
      Pra qual tamanho de fome é esse item
    </h3>
    <p class="text-paragraph-2 text-neutral-75 !font-light">
      Dê mais detalhes para que o cliente possa planejar a refeição
    </p>
    <div class="flex items-center mt-24 gap-24">
      <o-radio
        size="md"
        val="Não se aplica"
        :model-value="tamanho_fome"
        @update:model-value="(value) => emit('update:tamanho_fome', value)"
        label="Não se aplica"
      ></o-radio>
      <o-radio
        size="md"
        val="1 pessoa"
        :model-value="tamanho_fome"
        @update:model-value="(value) => emit('update:tamanho_fome', value)"
        label="1 pessoa"
      ></o-radio>
      <o-radio
        size="md"
        val="2 pessoas"
        :model-value="tamanho_fome"
        @update:model-value="(value) => emit('update:tamanho_fome', value)"
        label="2 pessoas"
      ></o-radio>
      <o-radio
        size="md"
        val="3 pessoa"
        :model-value="tamanho_fome"
        @update:model-value="(value) => emit('update:tamanho_fome', value)"
        label="3 pessoa"
      ></o-radio>
      <o-radio
        size="md"
        val="4 pessoas"
        :model-value="tamanho_fome"
        @update:model-value="(value) => emit('update:tamanho_fome', value)"
        label="4 pessoas"
      ></o-radio>
    </div>
  </section>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
const { categorias } = storeToRefs(useCardapioStore())

const props = defineProps([
  'nome',
  'descricao',
  'preco',
  'codigo_item',
  'categoria',
  'foto',
  'tamanho_fome',
])
const emit = defineEmits([
  'update:categoria',
  'update:nome',
  'update:descricao',
  'update:preco',
  'update:codigo_item',
  'update:foto',
  'update:tamanho_fome',
])
const tamanhoFome = ref('')
const imgPrato = ref()

const getFoto = async (value) => {
  imgPrato.value = value
  await nextTick()
  emit('update:foto', imgPrato.value)
}
const categoriaSelecionada = ref('')

function ruleSelect(val) {
  if (val === null) {
    return 'Você deve escolher uma categoria!'
  }
}
watch(
  () => categorias.value,
  (categorias) => {
    categoriaSelecionada.value = categorias[0]
  }
)
</script>

<style lang="sass">

textarea
  resize: none


.detalhes-grid
  display: grid
  grid-template-columns: repeat(12,1fr)
  gap: 1rem
  padding: 2rem 1.5rem 1.5rem 1.5rem
  @media (max-width: 599px)
    grid-template-columns: 1fr
</style>
