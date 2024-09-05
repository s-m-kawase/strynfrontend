<template>
  <q-card class="card-tabela_pedido card" flat>
    <div
      class="card-tabela_pedido-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Itens</h3>
    </div>
    <div class="card-tabela_pedido-content">
      <div class="tabela-header py-14">
        <p class="tabela-header_item text-paragraph-2 text-neutral-100">Qtd</p>
        <p class="tabela-header_item text-paragraph-2 text-neutral-100">
          Itens
        </p>
        <p class="tabela-header_item text-paragraph-2 text-neutral-100">
          Valor
        </p>
      </div>
      <div class="tabela-conteudo py-4" v-for="item in itens_pedido" :key="item.id">
        <p class="tabela_conteudo_item text-paragraph-2 text-neutral-100">
          {{item.multiplicador_item_pedido}}x
        </p>
        <p class="tabela_conteudo_item text-paragraph-2 text-neutral-100">
          {{item.item}}
        </p>
        <p class="text-neutral-100 text-paragraph-2 ml-2">
          <span class="text-neutral-75 text-paragraph-4">R$</span>
          {{ FMoney(item.preco_total * item.quantidade) }}
        </p>
      </div>

    </div>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'

const { FMoney } = GLOBAL

const props = defineProps({
  itens_pedido:{
    type: Array,
    required: true
  }

})

const arrItens = [
  {
    id: 0,
    nome: 'Estrogonoff de frango com arroz e batata a dorê!',
    qtd: 300,
    valor: 128.50
  },
  {
    id: 1,
    nome: 'Coca-cola, 350ml',
    qtd: 1,
    valor: 8.00
  }
]
</script>

<style lang="sass" scoped>
.card-tabela_pedido
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem

.tabela-header
  display: grid
  grid-template-columns: minmax(40px, 48px) 1fr 96px
  gap: 6px
  align-items: center
  min-height: 3rem
  border-bottom: 1px solid rgba(var(--neutral-30), 1)


.tabela-conteudo
  display: grid
  grid-template-columns: minmax(40px, 48px) 1fr 96px
  gap: 6px
  align-items: center
  border-bottom: 1px solid rgba(var(--neutral-30), 1)
  min-height: 3rem
</style>
