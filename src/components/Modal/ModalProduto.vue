<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    ref="dialogRef"
    :seamless="true"
  >
    <q-layout view="hHh lpr lFf" class="bg-white w-full h-screen">
      <HeaderMobile
        :title="currentProduct.nome"
        @click:close="dialogRef.hide()"
      />
      <div class="h-[240px] relative bg-foto">
        <q-img
          :no-spinner="true"
          class="rounded-0 w-full h-full object-cover"
          :src="currentProduct.foto ? currentProduct.foto : imgPlaceholder"
        />
      </div>
      <div class="produtoInfo">
        <h4 class="pdt-title text-title-6 text-neutral-100">
          {{ currentProduct.nome }}
        </h4>
        <p class="text-paragraph-3 text-neutral-75 font-thin">
          {{ currentProduct.descricao }}
        </p>
        <span class="text-paragraph-3 text-neutral-100 font-medium">
          Serve {{ currentProduct.tamanho_fome }}</span
        >
        <div class="price flex gap-12 items-end">
          <p class="inline text-primary-pure">
            R$ <span>{{ FMoney(currentProduct.preco) }}</span>
          </p>
          <!-- <p v-if="discount" class="inline text-paragraph-3 line-through">
            R$ <span>{{ FMoney(discount) }}</span>
          </p> -->
        </div>

        <div class="time border border-neutral-30 rounded-md">
          <div>
            <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
            <p class="text-neutral-80 text-paragraph-3">15 a 20 minutos</p>
          </div>

          <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
        </div>
      </div>

      <ListaComplementos />
      <ListaComplementos />
      <ListaComplementos />
      <ListaComplementos />
      <ListaComplementos />

      <!-- <q-form
        ref="form"
        class="flex flex-col flex-nowrap"
        @submit="handleSubmitForm"
      >
        <ItemSingleProduto
          :title="dadosListHeader[0].title"
          :number="dadosListHeader[0].number"
          :options="dadosListHeader[0].options"
        />

        <div>
          <q-list v-for="ponto in pontosDaCarne" :key="ponto.id">
            <ItemListaComplemento :title="ponto.ponto" :value="ponto.value" />
          </q-list>
        </div>

        <ItemSingleProduto
          :title="dadosListHeader[1].title"
          :number="dadosListHeader[1].number"
          :options="dadosListHeader[1].options"
        />

        <q-list v-for="item in acompanhamentos" :key="item.id">
          <ItemListaComplemento :title="item.title" :subtitle="item.subtitle" />
        </q-list>

        <ItemSingleProduto
          :title="dadosListHeader[2].title"
          :number="dadosListHeader[2].number"
          :options="dadosListHeader[2].options"
        />

        <q-list v-for="item in sobremesas" :key="item.id">
          <ItemListaComplemento :title="item.title" :subtitle="item.subtitle" />
        </q-list>

        <div class="mx-20 my-24">
          <o-input
            label="Alguma observação?"
            size="lg"
            type="textarea"
            name="descricao_prato"
            placeholder="Ex: tirar cebola, maionese à parte etc"
            counter
            maxlength="140"
            :model-value="observacao"
          ></o-input>
        </div>

        <q-separator />

        <div class="flex gap-8 mx-20 py-8">
          <OButton
            primary
            type="submit"
            align="between"
            class="flex-1 h-40 p-12"
          >
            <p class="text-paragraph-3">Adicionar</p>
            <p class="text-paragraph-3">
              <span class="text-paragraph-4 mr-8 text-neutral-30">R$</span>
              {{ FMoney(50.25) }}
            </p>
          </OButton>
        </div>
      </q-form> -->
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import GLOBAL from 'src/utils/GLOBAL'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { storeToRefs } from 'pinia'
import ItemSingleProduto from 'src/components/Header/HeaderComplemento.vue'
import ItemListaComplemento from 'src/components/VisaoCliente/ItemListaComplemento.vue'
import ButtonCounter from 'src/components/ButtonCounter/ButtonCounter.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import ListaComplementos from 'src/components/VisaoCliente/ListaComplementos.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const props = defineProps({
  idAtivo: [Number, String],
})

const emit = defineEmits(['click:close'])

function handleSubmitForm() {
  emit('submit:close')
  console.log('Fechou!')
}

const { produtos } = storeToRefs(useCardapioStore())

const currentProduct = ref()

watch(
  () => props.idAtivo,
  () => {
    currentProduct.value = produtos.value.find(
      (produto) => produto.id === props.idAtivo
    )
  },
  { deep: true }
)

const dialogRef = ref(Element)

const { FMoney } = GLOBAL

// ITEM DO PRODUTO
// const pontoDaCarne = ref('aoPonto')

const pontosDaCarne = [
  {
    id: 1,
    ponto: '1° Ao ponto',
    value: 'aoPonto',
  },
  {
    id: 2,
    ponto: '1° Bem passada',
    value: 'bemPassada',
  },
  {
    id: 3,
    ponto: '1º Mal passada',
    value: 'malPassada',
  },
]

const acompanhamentos = [
  {
    id: 1,
    title: 'Alface',
    subtitle: '+ 3,00',
    image: 'src/assets/img/alface.png',
    price: 3,
  },
  {
    id: 2,
    title: 'Bacon',
    subtitle: '+ 3,00',
    image: 'src/assets/img/bacon.png',
    price: 3,
  },
]

const sobremesas = [
  {
    id: 1,
    title: 'Brownie de avelã',
    weight: 70,
    price: 9,
  },
]

const observacao = ref('')

defineExpose({
  dialogRef,
})

const dadosListHeader = ref([
  {
    title: 'Escolha o ponto da carne',
    number: 10,
    options: 'Obrigatório',
  },
  {
    title: 'Adicione acompanhamentos',
    number: 10,
    options: 'Opcional',
  },
  {
    title: 'Adicione Sobremesas ao pedido',
    number: 10,
    options: 'Opcional',
  },
  {
    title: 'Adicione bebidas ao pedido',
    number: 10,
    options: 'Opcional',
  },
])
</script>

<style lang="sass" scoped>
.produtoInfo
  display: flex
  flex-direction: column
  gap: .75rem
  padding: 1.25rem

.time
  display: flex
  justify-content: space-between
  align-items: center
  padding: .75rem

.list-header
  padding: .75rem 1.25rem
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: center

.tag
  padding: .25rem .5rem

.q-radio__label
  margin-left: 0

q-item
  padding: 7px

.q-img__image
  border-radius: 0

.item-wrapper
  display: flex
  align-items: center
  padding: .625rem 1.25rem

.buyBtn
  padding: .75rem

.absBtn
  transform: translate(0, -50%)

.bg-foto
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))
</style>

<!-- {
  "id": 3,
  "categoria_read": [
      {
          "id": 7,
          "nome": "Pizza",
          "status": false
      }
  ],
  "grupo_complemento_read": [
      {
          "id": 2,
          "complemento_read": [
              {
                  "id": 6,
                  "nome": "Cebola",
                  "codigo_complemento": "2",
                  "descricao": "cebola",
                  "preco": "3.00",
                  "foto": "/media/mukymushi_P0mDSyX.jpg",
                  "status_venda": false
              }
          ],
          "nome": "saladas",
          "obrigatoriedade": false,
          "quantidade_minima": 1,
          "quantidade_maxima": 10,
          "complemento": [
              6
          ]
      }
  ],
  "nome": "Pizza Strogonoff de Frango",
  "descricao": "Pizza Strogonoff de Frango",
  "preco": "28.00",
  "status_venda": false,
  "tamanho_fome": "3 pessoas",
  "foto": null,
  "categoria": [
      7
  ],
  "grupo_complemento": [
      2
  ]
} -->

{ grupo_1:{ nome:acompanhamentos, obrigatorio:true, [{name:alface, max: 10},
{name:bacon, max}] }, grupo_2:{ nome:acompanhamentos, obrigatorio:true,
[{name:alface, max: 10}, {name:bacon, max}] } }
