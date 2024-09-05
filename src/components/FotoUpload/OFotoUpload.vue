<template>
  <div class="h-full">
    <q-img
      :src="imageUrl"
      spinner-color="white"
      class="w-full h-full rounded-md"
      @click="handleClickInLabel"
    ></q-img>
    <label
      class="bg-primary-pure-10 input-image absolute h-40 inline-flex items-center justify-center rounded-md w-max py-10 px-16 cursor-pointer"
      for="input_file_1 "
      @click="handleClickInLabel"
      
    >
      <span class="text-paragraph-2 text-primary-pure">Adicionar foto</span>
    </label>

    <q-input
      @update:model-value="handleUpload"
      filled
      type="file"
      hint="Native file"
      ref="inputFile"
      class="invisible"
      accept="image/png, image/jpeg"
    />
  </div>
</template>

<script setup>
import { ref, warn, onMounted, watch } from 'vue'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'

const emit = defineEmits(['imageUrl'])
const props = defineProps({
  url: {
    type: Object,
  },
})

const image = ref(null)
const imageUrl = ref('')
const inputFile = ref(null)

const handleUpload = (val) => {
  image.value = val[0]
  if (image.value) {
    imageUrl.value = URL.createObjectURL(image.value)
    emit('imageUrl', image.value)
  }
}

onMounted(() => {
  if (props.url && typeof props.url !== 'string') {
    imageUrl.value = URL.createObjectURL(props.url)
  } else {
    imageUrl.value = process.env.DEV
      ? `http://localhost:8000${props.url}`
      : props.url
  }
})

const handleClickInLabel = () => {
  inputFile.value.getNativeElement().click()
}
</script>

<style lang="sass" scoped>

.input-image
    top: 50%
    left: 50%
    transform: translate(-50%, -50%)

    input[type="file"]
      -webkit-appearance: none
</style>
