<template>
  <q-list
    class="bg-white border-b border-b-neutral-30 mt-64"
    v-if="sacola?.itens_read?.length"
  >
    <ItemLista
      v-for="item in sacola?.itens_read"
      :key="item.id"
      :id="item.id"
      :id_item_cardapio="item?.id_item_cardapio"
      :title="item?.item"
      :foto="setFoto(item?.foto_item)"
      :price="item?.preco_total"
      :complementos="item?.complementos"
      :quantidade="item?.multiplicador_item_pedido"
      @increment="$emit('increment', item.id)"
      @decrement="$emit('decrement', item.id)"
      @remover_item="$emit('remover_item', item.id)"
      @click:open="handleClickModalProduto"
    />
    <q-item clickable v-ripple to="/cliente/visao-geral" class="addItems">
      <q-item-section>
        <p class="text-primary-pure text-paragraph-3 !font-normal">
          Adicionar mais itens
        </p>
      </q-item-section>
    </q-item>
  </q-list>

  <NaoEncontrado
    v-else-if="!sacola?.itens_read?.length && !isLoading"
    class="h-screen"
    titulo="Sua sacola está vazia"
    subtitulo="Adicione itens para continuar"
  />

  <q-inner-loading :showing="!sacola?.itens_read?.length && isLoading">
    <q-spinner color="primary" size="5rem" :thickness="3" />
  </q-inner-loading>

  <q-footer
    v-if="sacola?.itens_read?.length"
    bordered
    class="bg-white text-primary px-20 pt-12 pb-32 lg:max-w-[350px] lg:mx-auto"
  >
    <q-item class="flex flex-col !p-0">
      <q-item-section
        class="flex flex-row justify-between items-center text-neutral-100 mt-4"
      >
        <p>Total</p>
        <p>
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ FMoney(sacola?.subtotal) }}
        </p>
      </q-item-section>
      <OButton
        size="lg"
        primary
        type="submit"
        class="w-full mt-12 text"
        @click="$emit('openModalPagamento')"
      >
        <span class="text-paragraph-3 !font-normal"> Ir para Pagamento </span>
      </OButton>
    </q-item>
  </q-footer>
</template>

<script setup>
import { ref, inject, computed, onMounted, watch } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import ItemLista from 'src/components/VisaoCliente/ItemLista.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
import NaoEncontrado from 'src/components/NaoEncontrado/NaoEncontrado.vue'

import GLOBAL from 'utils/GLOBAL'

const pedidoAtual = inject('pedidoAtual')
const sacola = inject('sacola')
const isLoading = inject('isLoading')
const { modalProdutoClienteView } = inject('modalProdutoClienteView')
const { FMoney } = GLOBAL

// const props = defineProps({
//   sacola: {
//     type: Object,
//     default: () => {},
//   },
// })



const emit = defineEmits([
  'openModalPagamento',
  'increment',
  'decrement',
  'remover_item',
])

const setFoto = (imgPath) => {
  const urlBackend = process.env.API_URL.replace('/api/', '')
  if (imgPath) {
    return urlBackend + imgPath
  } else {
    return imgPlaceholder
  }
}

function handleClickModalProduto(id, id_item_cardapio, event) {
  console.log(id, id_item_cardapio, 'AQUI ESTÁ')

  const itemPedido = pedidoAtual.value.itens_read.find((item) => item.id === id)

  console.log(itemPedido, 'AQUI ESTÁ O ITEM PEDIDO')
  if (!event.target.closest('.q-btn')) {
    modalProdutoClienteView.open({
      data: {
        id_item_pedido: itemPedido.id,
        id_produto: id_item_cardapio,
        itemPedido,
      },
    })
  } else {
    event.stopPropagation()
  }
}

const slide = 'snap-start'
</script>

<style lang="sass">
.item-container
  display: flex
  align-items: flex-start
  margin-top: 1rem
  margin-inline: .375rem

.item-header
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: flex-start

.addItems
  padding: 1.5rem
  text-align: center
</style>
