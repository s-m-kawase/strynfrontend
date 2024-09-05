<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" class="w-full" style="background-color: #fff">
      <HeaderMobile title="Username" @click:close="close()" />
      <q-page-container class="px-20 flex flex-col h-full">
        <o-input
          class="w-full mt-20"
          label="Username"
          size="lg"
          v-model="username"
          type="text"
          required
          name="username"
          lowercase
        >
        </o-input>
        <OButton
          class="w-full mt-auto mb-20"
          secondary
          size="lg"
          :loading="isLoading"
          :disabled="isLoading"
          @click="alterarNome"
        >
          Atualizar
        </OButton>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref, watch } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OInput from 'components/Input/OInput.vue'
import OButton from 'components/Button/OButton.vue'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { storeToRefs } from 'pinia'

const { alterarUserName } = useUsuarioStore()
const { usuarioLogado, isLoading } = storeToRefs(useUsuarioStore())

const sacola = inject('sacola')

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const slide = 'snap-start'

const username = ref('')
const loading = ref(false)

watch(
  () => usuarioLogado.value.usuario?.username,
  (v) => {
    if (!v) return
    username.value = v
  },
  { immediate: true }
)

const handleClickModalSacola = () => {
  sacola.open()
}

const alterarNome = async () => {
  await alterarUserName(username.value)
}
</script>
