<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
      <div>
        <div class="detalhes-grid border-b border-neutral-30">
          <div class="col-span-8 sm:col-span-full">
            <o-select
              :model-value="categoria"
              @update:model-value="(value) => emit('update:categoria', value)"
              :options="categorias.filter((item) => item.id !== 0)"
              option-value="id"
              option-label="nome"
              size="lg"
              behavior="menu"
              label="Categorias*"
              :rules="[ruleSelect]"
              :reactive-rules="true"
              :dropdown-icon="`img: ${arrowSelect}`"
            ></o-select>

            <o-input
              class="w-full"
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
              :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
            >
            </o-input>
            <o-input
              class="w-full mt-16"
              label="Preço*"
              size="lg"
              placeholder="R$"
              type="text"
              required
              name="preco_prato"
              counter
              reverse-fill-mask
              mask="###.###.###.###.###,##"
              :model-value="preco"
              @update:model-value="(value) => emit('update:preco', value)"
              :rules="[(val) => !!val || 'Esse campo não pode ser vazio']"
            >
            </o-input>
            <o-input
              class="w-full mt-16"
              label="Descrição"
              size="lg"
              type="textarea"
              name="descricao_prato"
              placeholder="Descreva seu item"
              counter
              maxlength="1000"
              :model-value="descricao"
              @update:model-value="(value) => emit('update:descricao', value)"
            ></o-input>
          </div>
          <div class="col-span-4 sm:col-span-full">
            <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
            <p class="text-paragraph-3 text-neutral-80 !font-light">
              Aparece na listagem e no detalhe do prato.
            </p>
            <base-card-dashed class="w-full h-[237px] mt-12">
              <o-foto-upload :url="props.foto" @imageUrl="getFoto" />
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
              val="Nao se aplica"
              label="Não se aplica"
              class="flex gap-4"
              :model-value="tamanho_fome"
              @update:model-value="
                (value) => emit('update:tamanho_fome', value)
              "
            ></o-radio>
            <o-radio
              size="md"
              val="1 pessoa"
              label="1 pessoa"
              class="flex gap-4"
              :model-value="tamanho_fome"
              @update:model-value="
                (value) => emit('update:tamanho_fome', value)
              "
            ></o-radio>
            <o-radio
              size="md"
              val="2 pessoas"
              label="2 pessoas"
              class="flex gap-4"
              :model-value="tamanho_fome"
              @update:model-value="
                (value) => emit('update:tamanho_fome', value)
              "
            ></o-radio>
            <o-radio
              size="md"
              val="3 pessoas"
              label="3 pessoas"
              class="flex gap-4"
              :model-value="tamanho_fome"
              @update:model-value="
                (value) => emit('update:tamanho_fome', value)
              "
            ></o-radio>
            <o-radio
              size="md"
              val="4 pessoas"
              label="4 pessoas"
              class="flex gap-4"
              :model-value="tamanho_fome"
              @update:model-value="
                (value) => emit('update:tamanho_fome', value)
              "
            ></o-radio>
          </div>
        </section>
      </div>
    </q-scroll-area>
  </div>
</template>

<script setup>
import { ref, nextTick, watch, inject } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import {useCategoriasStore} from 'src/stores/categorias/categorias.store';
import {useCardapioStore} from 'src/stores/cardapio/cardapio.store';
import arrowSelect from 'src/assets/img/arrow.svg'
const {gruposComplementos} = storeToRefs(useCardapioStore());
const { categorias} = storeToRefs(useCategoriasStore())

const props = defineProps([
  'nome',
  'descricao',
  'preco',
  'categoria',
  'foto',
  'tamanho_fome',
  'grupo_complemento',
])
const emit = defineEmits([
  'update:categoria',
  'update:nome',
  'update:descricao',
  'update:preco',
  'update:foto',
  'update:tamanho_fome',
  'update:grupo_complemento',
])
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
// watch(
//   () => categorias.value,
//   (categorias) => {
//     categoriaSelecionada.value = categorias[0]
//   }
// )


 const carrinho = [
  {
    id: 1,
    nome_produto: 'Pizza',
    preco: 50.00,
    quantidade: 2,
  },
  {
    id: 2,
    nome_produto: 'Refrigerante',
    preco: 10.00,
    quantidade: 1,
  }
 ]
</script>

<style lang="sass" scoped>

textarea
  resize: none


.detalhes-grid
  display: grid
  grid-template-columns: repeat(12,1fr)
  padding: 2rem 1.5rem 1.5rem 1.5rem
  gap: 1rem
  @media (max-width: 599px)
    grid-template-columns: 1fr
</style>
