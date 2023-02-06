<template>
  <div>
      <h4 class="pdt-title text-title-9 text-neutral-80">
        Estrogonoff de frango com arroz e batata a dorê!
        {{ produto }}
      </h4>
      <p>
        Estrogonoff de peito de frango com arroz branco e batata a dorê! 
      </p>
      <span>Serve 1 pessoa (500g)</span>
      <div class="price flex gap-12 mt-auto pt-32 items-end">
        <!-- <p class="inline text-primary-pure">
          R$ <span>{{ produto.preco.preco_novo }}</span>
        </p>
        <p class="inline text-paragraph-3 line-through">
          R$ <span>{{ produto.preco.preco_antigo }}</span>
        </p> -->
      </div>
  </div>
</template>

<script setup>
import { ref, defineProps } from 'vue'
const props = defineProps(['produto'])
</script>

<style lang="sass">
  .header-wrapper
    display: flex
    gap: .75rem
    padding: .9375rem 1.25rem 

  .header-title
    font-weight: lighter
    text-transform: uppercase
    width: 263px
    text-align: center
</style>
