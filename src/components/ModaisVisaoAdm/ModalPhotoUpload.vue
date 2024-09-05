<template>
  <q-dialog :model-value="state.open" @update:model-value="close()">
    <q-card class="q-dialog-plugin dark:bg-d-neutral-10">
      <header
        class="flex items-center bg-primary-pure py-16 px-24 justify-between"
      >
        <p class="text-title-4 text-white">
          {{ props.state.data.situationObj.texto }}
        </p>
        <q-icon
          name="close"
          color="white"
          class="cursor-pointer"
          @click="onDialogCancel"
        />
      </header>

      <div class="p-24 flex flex-col justify-between">
        <q-file
          color="primary"
          filled
          v-model="foto"
          label="Selecionar arquivo de foto"
          accept=".jpg, image/*"
          @update:model-value="(val) => handleClickPhotoChange(val)"
        >
          <template v-slot:prepend>
            <q-icon name="cloud_upload" />
          </template>
          <template v-slot:append v-if="model">
            <q-icon
              name="close"
              @click.stop.prevent="model = null"
              class="cursor-pointer"
            />
          </template>
        </q-file>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, inject } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'
import { tr } from 'date-fns/locale'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'

const { trocarFotoAvatar, trocarFotoCapa } = useRestauranteStore()

const {trocarFotoPerfil} = useUsuarioStore()

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const emits = defineEmits(['update:foto'])

const { modalPhotoUpload } = inject('modalPhotoUpload')

const model = ref(null)

const foto = ref(null)

function onDialogCancel() {
  foto.value = null
  props.close()
}

function onDialogOK() {
  
  props.close()
}

async function handleClickPhotoChange(val) {
  if (!val) return
  if (val && props.state.data.situationObj.situation === 'avatar') {
    await trocarFotoAvatar(val)
    props.close()
    foto.value = null
  } else if (val && props.state.data.situationObj.situation === 'capa') {
    await trocarFotoCapa(val)
    props.close()
    foto.value = null
  } else if (val && props.state.data.situationObj.situation === 'perfil') {
    const imagem = URL.createObjectURL(val)
    await trocarFotoPerfil(imagem)
    props.close()
    foto.value = null
  }
}
</script>
