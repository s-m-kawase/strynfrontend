<template>
  <div class="product-wrapper">
    <div>
      <h4 class="text-paragraph-2">Fettucine ao molho a bolonesa!</h4>
      <p class="text-paragraph-3 mt-[6px]">
        Nosso Fettucine ao nosso delicioso molho bolonhesa, super caprichado!
        Foto Ilustrativa - Prato Individual.
      </p>
      <div class="price flex gap-12 mt-32 items-end">
        <p class="inline text-primary-pure">R$ <span>32,90</span></p>
        <p class="inline text-paragraph-3 line-through">
          R$ <span>32,90</span>
        </p>
      </div>
    </div>

    <div class="img-wrapper">
      <q-img :src="produtoImg" width="96px" />
    </div>
  </div>
</template>

<script setup>
import produtoImg from 'src/assets/img/fetuccine.png'
</script>

<style lang="sass">
.product-wrapper
    display: grid
    grid-template-columns: 1fr 96px
    padding: 1.25rem
    gap: .75rem
</style>
