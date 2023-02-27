<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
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
            disable
            dropdown-icon="img:src/assets/img/arrow.svg"
          ></o-select>

          <o-select
            :model-value="grupo_complemento"
            @update:model-value="
              (value) => emit('update:grupo_complemento', value)
            "
            :options="
              gruposComplementos.map((gp) => ({ value: gp.id, label: gp.nome }))
            "
            multiple
            map-options
            emit-value
            size="lg"
            label="Grupo de complemento*"
            :rules="[ruleSelect]"
            :reactive-rules="true"
            dropdown-icon="img:src/assets/img/arrow.svg"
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
          >
          </o-input>
          <o-input
            class="w-full"
            label="Preço*"
            size="lg"
            placeholder="R$"
            type="text"
            required
            reverse-fill-mask
            mask="###.###.###.###.###,##"
            name="preco_prato"
            prefix="R$"
            counter
            maxlength="1000"
            :model-value="preco"
            @update:model-value="(value) => emit('update:preco', value)"
          >
          </o-input>
          <o-input
            class="w-full"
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
        </div>
        <div class="col-span-4 sm:col-span-full">
          <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
          <p class="text-paragraph-3 text-neutral-80 !font-light">
            Aparece na listagem e no detalhe do prato.
          </p>
          <base-card-dashed class="w-full h-[237px] mt-12">
            <div class="h-full">
              <q-img
                :src="imageInicial"
                spinner-color="white"
                class="w-full h-full rounded-md"
              ></q-img>
              <label
                class="bg-primary-pure-10 input-image absolute h-40 inline-flex items-center justify-center rounded-md w-max py-10 px-16 cursor-pointer"
                for="input_file_1 "
                @click="handleClickInLabel"
              >
                <span class="text-paragraph-2 text-primary-pure"
                  >Trocar imagem</span
                >
              </label>

              <q-input
                @update:model-value="handleUpload"
                filled
                type="file"
                hint="Native file"
                ref="inputFile"
                class="invisible"
                accept="image/png, image/jpeg"
              />
            </div>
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
            @update:model-value="(value) => emit('update:tamanho_fome', value)"
          ></o-radio>
          <o-radio
            size="md"
            val="1 pessoa"
            label="1 pessoa"
            class="flex gap-4"
            :model-value="tamanho_fome"
            @update:model-value="(value) => emit('update:tamanho_fome', value)"
          ></o-radio>
          <o-radio
            size="md"
            val="2 pessoas"
            label="2 pessoas"
            class="flex gap-4"
            :model-value="tamanho_fome"
            @update:model-value="(value) => emit('update:tamanho_fome', value)"
          ></o-radio>
          <o-radio
            size="md"
            val="3 pessoas"
            label="3 pessoas"
            class="flex gap-4"
            :model-value="tamanho_fome"
            @update:model-value="(value) => emit('update:tamanho_fome', value)"
          ></o-radio>
          <o-radio
            size="md"
            val="4 pessoas"
            label="4 pessoas"
            class="flex gap-4"
            :model-value="tamanho_fome"
            @update:model-value="(value) => emit('update:tamanho_fome', value)"
          ></o-radio>
        </div>
      </section>
    </q-scroll-area>
  </div>
</template>

<script setup>
import { ref, nextTick, watch, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'

const { categorias, gruposComplementos } = storeToRefs(useCardapioStore())
const { itemProduto } = storeToRefs(useCardapioStore())
const groups = ref([])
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
const imageInicial = ref(
  itemProduto.value.foto
    ? itemProduto.value.foto
    : 'https://luigispizzakenosha.com/wp-content/uploads/placeholder.png'
)
const image = ref(null)
const inputFile = ref(null)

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

const handleUpload = (val) => {
  image.value = val[0]
  if (image.value) {
    imageInicial.value = URL.createObjectURL(image.value)
    console.log(image.value)
    console.log('imageFN', imageInicial.value)
    itemProduto.value.foto = image.value
  }
}

const handleClickInLabel = () => {
  inputFile.value.getNativeElement().click()
}

onMounted(() => {
  if (typeof itemProduto.value.foto !== 'string')
    handleUpload([itemProduto.value.foto])
})
</script>

<style lang="sass">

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
