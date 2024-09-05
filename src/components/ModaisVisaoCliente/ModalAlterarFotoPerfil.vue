<template>
  <q-dialog :model-value="state.open" @update:model-value="close()">
    <q-card class="q-dialog-plugin dark:bg-d-neutral-10">
      <header
        class="flex items-center bg-primary-pure py-16 px-24 justify-between"
      >
        <p class="text-title-4 text-white">Alterar Foto de Perfil</p>
        <q-icon
          name="close"
          color="white"
          class="cursor-pointer"
          @click="close"
        />
      </header>

      <q-card-section>
        <q-img
          :src="imageUrl"
          spinner-color="white"
          class="w-full h-[200px] rounded-md"
          @click="handleClickInLabel"
        ></q-img>
      </q-card-section>
      <q-card-actions align="right" >
        <label
      class="bg-primary-pure-10 input-image h-40 inline-flex items-center justify-center rounded-md w-max py-10 px-16 cursor-pointer"
      for="input_file_1 "
      @click="handleClickInLabel"
    >
      <span class="text-paragraph-2 text-primary-pure">Alterar foto</span>
    </label>

    <q-input
      @update:model-value="handleUpload"
      filled
      type="file"
      hint="Native file"
      ref="inputFile"
      class="invisible hidden"
      accept="image/png, image/jpeg"
    />
    <OButton primary label="Salvar" class="ml-8" size="md" @click="handleClickPhotoChange(image)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, warn, onMounted, watch, inject } from 'vue'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OButton from 'components/Button/OButton.vue'

const trocarFotoPerfil = inject('trocarFotoPerfil')

const emit = defineEmits(['imageUrl'])
const props = defineProps({
  url: {
    type: Object,
  },
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const image = ref(null)
const imageUrl = ref('')
const inputFile = ref(null)

const handleUpload = (val) => {
  image.value = val[0]
  if (image.value) {
    imageUrl.value = URL.createObjectURL(image.value)
  }
}

const handleClickPhotoChange = async (image) => {
  await trocarFotoPerfil(image)
  props.close()
}

const handleClickInLabel = () => {
  inputFile.value.getNativeElement().click()
}

watch(
 () => props.state.open,
 (v) => {
  if(props.state.data.foto){
    imageUrl.value = props.state.data.foto
  } else {
    imageUrl.value = 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Placeholder_view_vector.svg'
  }
  


 }

)

</script>

<style lang="sass" scoped
>

.input-image
    // top: 50%
    // left: 50%
    // transform: translate(-50%, -50%)

    input[type="file"]
      -webkit-appearance: none
</style>
