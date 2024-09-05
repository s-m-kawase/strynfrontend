<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :seamless="false"
    :maximized="true"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" class="bg-white">
      <HeaderMobile :title="currentProduct?.nome" @click:close="close()" />

      <div class="pt-64">
        <div class="h-[240px] relative bg-foto">
          <q-img
            :no-spinner="true"
            class="rounded-0 w-full h-full object-cover"
            :src="currentProduct?.foto ? currentProduct?.foto : imgPlaceholder"
          />
        </div>
        <div class="produtoInfo">
          <template v-if="!isLoading">
            <h4 class="pdt-title text-title-6 text-neutral-100">
              {{ currentProduct?.nome }}
            </h4>
            <p
              class="text-paragraph-3 text-neutral-75 font-thin"
              v-if="currentProduct?.descricao"
            >
              {{ currentProduct?.descricao }}
            </p>
            <span class="text-paragraph-3 text-neutral-100 font-medium">
              Serve {{ currentProduct?.tamanho_fome }}</span
            >
            <div class="price flex gap-12 items-end">
              <p class="inline text-primary-pure">
                R$
                <span>{{
                  currentProduct?.preco && FMoney(currentProduct.preco)
                }}</span>
              </p>
            </div>
            <div class="time border border-neutral-30 rounded-md">
              <div>
                <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
                <p
                  class="text-neutral-80 text-paragraph-3"
                  v-if="state.data.restaurante?.tempo_estimado_read"
                >
                  {{ state.data.restaurante?.tempo_estimado_read[0].tempo }}
                </p>
              </div>

              <q-icon
                size="1.5rem"
                name="svguse:/icons.svg#icon-clock"
              ></q-icon>
            </div>
          </template>
          <div v-else>
            <q-skeleton width="80%" height="16px" />
            <q-skeleton width="80%" height="16px" class="mt-12" />
            <q-skeleton width="30%" height="16px" class="mt-12" />
            <q-skeleton width="30%" height="21px" class="mt-24" />
            <q-skeleton width="100%" height="62px" class="mt-12 p-12">
              <q-skeleton width="30%" height="16px" />
              <q-skeleton width="35%" height="16px" class="mt-6" />
            </q-skeleton>
          </div>
        </div>

        <q-form ref="form" @submit.prevent="handleSubmitProduto">
          <template
            v-if="currentProduct.grupo_complemento_read.length && !isLoading"
          >
            <ListaComplementos
              v-for="grupo_complemento in currentProduct?.grupo_complemento_read"
              :key="grupo_complemento.id"
              :grupo_complemento="grupo_complemento"
              :form="form"
              @update:model-value="
                ({ qnt, complemento_read_ID, preco }) =>
                  handleClickComplemento(
                    { qnt, complemento_read_ID, preco },
                    grupo_complemento.id
                  )
              "
            />
          </template>
          <q-skeleton
            width="100%"
            v-else-if="
              currentProduct.grupo_complemento_read.length && isLoading
            "
            square
          >
            <q-skeleton width="100%" height="56px" class="p-12" square />
            <q-skeleton width="100%" class="px-20 py-[1.875rem]" square />
          </q-skeleton>

          <div class="mx-20 my-24">
            <o-input
              label="Alguma observação?"
              size="lg"
              type="textarea"
              name="descricao_prato"
              placeholder="Ex: tirar cebola, maionese à parte etc"
              counter
              maxlength="140"
              v-model="observacao"
              v-if="!isLoading"
            ></o-input>
            <q-skeleton width="100%" height="120px" class="p-12" v-else />
          </div>

          <div class="pt-64">
            <q-footer
              bordered
              class="bg-white text-primary px-20 pb-20 lg:max-w-[350px] lg:mx-auto"
            >
              <div class="btn-container flex gap-8 py-8">
                <InputNumberClienteProduto
                v-if="!isLoading"
                  @update:model-value="updateQuantityProduct"
                  :model-value="quantityProduct"
                />
                <q-skeleton width="30%" height="40px" v-else />
              
          
                <OButton
                  primary
                  v-if="!isRemoveButton"
                  :loading="isLoading"
                  type="submit"
                  align="between"
                  class="flex-1 h-40 p-12"
                >
                  <p class="text-paragraph-3">Atualizar</p>
                  <p class="text-paragraph-3">
                    <span class="text-paragraph-4 mr-8 text-neutral-30"
                      >R$</span
                    >
                    {{ FMoney(valorFinal) }}
                  </p>
                </OButton>
                <OButton
                  v-else
                  primary
                  :loading="isLoading"
                  class="flex-1 h-40 p-12"
                  @click="handleClickRemoveItemPedido"
                >
                  <p class="text-paragraph-3">Remover</p>
                </OButton>
              </div>
            </q-footer>
          </div>
        </q-form>
      </div>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref, computed, onMounted, watch, provide } from 'vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import GLOBAL from 'src/utils/GLOBAL'
import ListaComplementos from 'src/components/VisaoCliente/ListaComplementos.vue'
import OInput from 'src/components/Input/OInput.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
import InputNumberClienteProduto from 'src/components/Input/InputNumberClienteProduto.vue'
import OButton from 'src/components/Button/OButton.vue'
import OLoading from 'components/OLoading/OLoading.vue'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'

const { FMoney } = GLOBAL
const { editarItemPedido, removerItemPedido } = useSacolaStore()
const { itensComplementosArr } = storeToRefs(useSacolaStore())
const { produtos, isLoading } = storeToRefs(useCardapioStore())
const { getProdutos } = useCardapioStore()
const { restaurante } = useRestauranteStore()

const emit = defineEmits(['click:close', 'update:model-value'])

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const currentProduct = ref({
  nome: '',
  foto: '',
  descricao: '',
  tamanho_fome: '',
  preco: 0,
  grupo_complemento_read: [],
  qnt: 0,
  model: {
    qnt: 0,
  },
})

const finalProductPrice = ref(0)
const totalComplementos = ref(0)
const form = ref(null)
const observacao = ref('')
const quantityProduct = ref(1)
const quantityComplemento = ref(null)

const isRemoveButton = computed(() => {
  if (quantityProduct.value === 0) {
    return true
  }
  return false
})

watch(
  () => itensComplementosArr.value,
  (v) => {
    itensComplementosArr.value.forEach((item) => {})
    const reduceComplementos = v.reduce((acc, item) => {
      if (item.precoComplemento) {
        return acc + item.precoComplemento * item.quantidade
      }
      return acc + item.total
    }, 0)
    totalComplementos.value = reduceComplementos
  },
  { deep: true }
)

/**
 * @description Observa mudanças em currentProduct e atualiza a quantidade do produto, mudando o valor total imediatamente;
 */
watch(
  () => currentProduct.value,
  (v) => {
    if (!v) return
    finalProductPrice.value = Number(
      currentProduct.value?.preco * quantityProduct.value
    )
  },
  { deep: true, immediate: true }
)

/**
 * @description Observa mudanças na quantidade do produto e atualiza a quantidade do produto, mudando o valor total imediatamente;
 */
watch(
  () => quantityProduct.value,
  (v) => {
    finalProductPrice.value = Number(
      currentProduct.value.preco * quantityProduct.value
    )
  },
  { deep: true, immediate: true }
)

const valorFinal = computed(() => {
  const calculoComplementos = Number(
    totalComplementos.value * quantityProduct.value
  )
  const calculoTotalProduto = Number(
    finalProductPrice.value + calculoComplementos
  )
  return calculoTotalProduto
})

/**
 * @description função que atualiza a quantidade do produto
 * @param {Number} value
 */

function updateQuantityProduct(value) {
  quantityProduct.value = value
}

const getCurrentProduct = (id) =>
  produtos.value.find((produto) => Number(produto.id) === Number(id))

const setQuantidadeJaExistente = (qnt) => {
  quantityProduct.value = qnt
}

const setQuantidadeComplementosJaExistente = (itemPedido) => {
  currentProduct.value?.grupo_complemento_read.forEach((grupo) => {
    grupo.complemento_read.forEach((complemento) => {
      if (!itemPedido.complementos.length) return
      const complementoDoCarrinho = itemPedido.complementos.find(
        (item) => item.id === complemento.id
      )
      if (!complementoDoCarrinho) return
      complemento.qnt = complementoDoCarrinho.quantidade
    })
  })
}

/**
 *  @description Atualiza que cria o array com os complementos no front-end
 * @param {array} arrItensPedido
 */
function populateItensComplementos(arrItensPedido) {
  if (!arrItensPedido) return
  itensComplementosArr.value = [
    ...arrItensPedido.complementos.map((item) => ({
      id: item.id,
      quantidade: item.quantidade,
      precoComplemento: item.valor,
    })),
  ]
}

watch(
  () => props.state.open,
  (v) => {
    if (v) {
      const { id_produto, itemPedido } = props.state.data
      const produtoDoCarrinho = getCurrentProduct(id_produto)
      populateItensComplementos(itemPedido)
      currentProduct.value = produtoDoCarrinho
      currentProduct.value?.grupo_complemento_read.forEach((grupo) => {
        grupo.complemento_read.forEach((complemento) => (complemento.qnt = 0))
      })
      setQuantidadeJaExistente(itemPedido.multiplicador_item_pedido)
      if (!itemPedido.complementos.length) return
      setQuantidadeComplementosJaExistente(itemPedido)
    } else {
      currentProduct.value = ''
    }
  },
  { immediate: true }
)

/**
 * @description função que verifica se o complemento já existe no array de complementos
 * @param {*} quantidade
 * @param {*} complementoID
 * @param {*} precoComplemento
 */
function checkIfComplementExists(quantidade, complementoID, precoComplemento) {
  const complementExists = itensComplementosArr.value.find(
    (item) => item.id === complementoID
  )
  if (complementExists) {
    complementExists.quantidade = quantidade
    return
  }
  const newItem = {
    id: complementoID,
    quantidade,
    precoComplemento: Number(precoComplemento),
  }

  itensComplementosArr.value = [...itensComplementosArr.value, newItem]
}

/**
 * @description função que atualiza o item do pedido ao clicar em adicionar um complemento
 *
 * @param {*} qtn quantidade do complemento
 * @param {*} complemento_read_ID id do complemento que está sendo adicionado
 * @param {*} preco preço do complemento que está sendo adicionado
 * @param {*} grupoID id do grupo do complemento que está sendo adicionado
 */
function handleClickComplemento({ qnt, complemento_read_ID, preco }, grupoID) {
  quantityComplemento.value = qnt
  currentProduct.value.grupo_complemento_read =
    currentProduct.value.grupo_complemento_read.map((grupo) => {
      if (grupo.id === grupoID) {
        grupo.complemento_read.forEach((complemento) => {
          if (complemento.id === complemento_read_ID) {
            complemento.qnt = qnt
          }
        })
      }
      return grupo
    })
  checkIfComplementExists(qnt, complemento_read_ID, preco)
}

/**
 * @description função que insere os produtos na sacola
 */
function handleSubmitProduto() {
  editarItemPedido(
    props.state.data.id_item_pedido,
    currentProduct.value.id,
    quantityProduct.value,
    itensComplementosArr.value,
    observacao.value
  )
  props.close()
}

/**
 * @description função que remove o item do pedido quando a quantidade é 0
 */
function handleClickRemoveItemPedido() {
  removerItemPedido(props.state.data.id_item_pedido)
  props.close()
}

onMounted(async () => {
  await getProdutos()
})
</script>

<style lang="sass" scoped>
.counter-wrapper
  position: relative !important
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
