<template>
  <div class="product-wrapper border-b border-neutral-30">
    <div class="flex flex-col">
      <h4 class="text-paragraph-2">{{ produto.nome_produto }}</h4>
      <p class="text-paragraph-3 mt-[6px]">
        {{ produto.descricao_produto }}
      </p>
      <div class="price flex gap-12 mt-auto pt-32 items-end">
        <p class="inline text-primary-pure">
          R$ <span>{{ produto.preco.preco_novo }}</span>
        </p>
        <p class="inline text-paragraph-3 line-through">
          R$ <span>{{ produto.preco.preco_antigo }}</span>
        </p>
      </div>
    </div>

    <div class="img-wrapper">
      <q-img :src="produtoImg" width="96px" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import produtoImg from 'src/assets/img/fetuccine.png'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const props = defineProps(['produto'])
</script>

<style lang="sass">
.product-wrapper
    width: 100%
    display: grid
    grid-template-columns: 1fr 96px
    padding: 1.25rem
    gap: .75rem
</style>
