<template>
  <div
    class="rounded-md border border-dashed border-primary-pure w-full h-[237px] mt-12 relative"
  >
    <q-img
      :src="imageUrl"
      spinner-color="white"
      class="w-full h-[237px]"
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
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const image = ref(null)
const imageUrl = ref('')
const inputFile = ref(null)

const handleUpload = (val) => {
  image.value = val[0]
  if (image.value) {
    imageUrl.value = URL.createObjectURL(image.value)
  }
}

const handleClickInLabel = () => {
  inputFile.value.getNativeElement().click()
}
</script>

<style></style>
