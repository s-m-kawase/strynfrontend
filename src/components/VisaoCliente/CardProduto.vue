<template>
  <div
    class="product-wrapper border-b border-neutral-30"
    @click="handleClick(id)"
  >
    <div class="flex flex-col">
      <h4 class="text-paragraph-2 capitalize text-neutral-100">{{ title }}</h4>
      <p class="text-paragraph-3 text-neutral-75 two-lines mt-[6px] capitalize">
        {{ description }}
      </p>
      <div class="price flex gap-12 mt-auto pt-32 items-end">
        <p class="inline text-primary-pure">
          R$ <span>{{ FMoney(price) }}</span>
        </p>
        <!-- <p class="inline text-paragraph-3 line-through" v-if="discount">
          R$ <span>{{ FMoney() }}</span>
        </p> -->
      </div>
    </div>

    <div class="rounded-md overflow-hidden w-96 h-80">
      <img
        :src="image ? image : imgPlaceholder"
        :alt="title"
        class="object-cover w-full h-full"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import GLOBAL from 'src/utils/GLOBAL'
import imgPlaceholder from 'src/assets/img/placeholder.png'

const { FMoney } = GLOBAL

const props = defineProps({
  id: [Number, String],
  title: String,
  description: String,
  price: [Number, String],
  discount: [Number, String],
  image: String,
})

const emit = defineEmits(['click:open'])

function handleClick(id) {
  emit('click:open', id)
}
</script>

<style lang="sass">
.product-wrapper
    width: 100vw
    display: grid
    grid-template-columns: 1fr 96px
    padding: 1.25rem
    gap: .75rem
    
</style>
