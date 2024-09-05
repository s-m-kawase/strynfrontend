<template>
  <HeaderMobile title="Forma de pagamento" />

  <div class="p-20">
    <p class="text-paragraph-2 mb-6">Pagamento na mesa</p>
    <q-list class="flex flex-col gap-12">
      <ItemPagamento
        v-for="item in itens"
        :key="item.key"
        :id="item.id"
        :title="item.title"
        :icon="item.icon"
        @click:open="handleClick('Foiii')"
      />

      <q-separator spaced />

      <p class="text-paragraph-2 mb-6">Pagamento online</p>
      <ItemPagamento
        v-for="item in itens"
        :key="item.key"
        :id="item.id"
        :title="item.title"
        :icon="item.icon"
        @click:open="handleClick('Foiii')"
      />
    </q-list>
  </div>
</template>

<script setup>
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ItemPagamento from 'src/components/VisaoCliente/ItemPagamento.vue'

const itens = [
  {
    id: 1,
    key: 1,
    title: 'Pagar na mesa',
    icon: 'svguse:/icons.svg#icon-payment',
  },
  {
    id: 2,
    key: 2,
    title: 'Vale refeição',
    icon: 'svguse:/icons.svg#icon-refeicao',
  },
  {
    id: 3,
    key: 3,
    title: 'Vale alimentação',
    icon: 'svguse:/icons.svg#icon-carrinho',
  },
]

function handleClick(id) {
  alert(id)
}
</script>

<style lang="scss" scoped></style>
