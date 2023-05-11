<template>
  <q-img :src="BackgroundHeader" class="w-full h-160 object-cover " />
</template>

<script setup>
import { ref } from 'vue'
import BackgroundHeader from 'src/assets/img/background-mobile.png'


const emit = defineEmits(['tree-points-click'])

const props = defineProps({
  restaurante: Object,
})

const tab = ref('quadro')
</script>

<style lang="sass" scoped>
.q-img__image
  border-radius: 0px !important
</style>
