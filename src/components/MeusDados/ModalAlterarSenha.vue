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
    <q-layout view="hHh lpr lFf" class="w-full" style="background-color: #ffff">
      <HeaderMobile title="Senha" @click:close="close()" />
      <q-page-container class="px-20 flex flex-col h-full">
        <q-form @submit.prevent="handleSubmit" class=" flex flex-col h-full" ref="form">
          <OInput
            class="mt-20"
            v-model="senhaAtual"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            size="lg"
            label="Senha atual"
            :type="type"
          >
            <template #append>
              <OButton
                class="!w-32 !h-32 !p-0 !min-h-0"
                size="sm"
                tertiary
                icon="visibility"
                @click="
                  type === 'password' ? (type = 'text') : (type = 'password')
                "
              >
              </OButton>
            </template>
          </OInput>
          <OInput
            v-model="novaSenha"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            size="lg"
            label="Nova senha"
            :type="type"
            class="mt-8"
          >
            <template #append>
              <OButton
                class="!w-32 !h-32 !p-0 !min-h-0"
                size="sm"
                tertiary
                icon="visibility"
                @click="
                  type === 'password' ? (type = 'text') : (type = 'password')
                "
              >
              </OButton>
            </template>
          </OInput>
          <OInput
            v-model="confirmarSenha"
            :rules="[
              (val) => (val && val === novaSenha) || 'As senhas não coincidem',
              (val) => !!val || 'Este campo é obrigatório',
            ]"
            size="lg"
            label="Confirme a nova senha"
            :type="type"
            class="mt-8"
          >
            <template #append>
              <OButton
                class="!w-32 !h-32 !p-0 !min-h-0"
                size="sm"
                tertiary
                icon="visibility"
                @click="
                  type === 'password' ? (type = 'text') : (type = 'password')
                "
              >
              </OButton>
            </template>
          </OInput>
          <OButton
            class="w-full mt-auto mb-20"
            secondary
            size="lg"
            type="submit"
            :loading="isLoading"
            :disabled="isLoading"
          >
          Atualizar
          </OButton>
        </q-form>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import ItemMenuPerfil from 'components/PerfilCliente/ItemMenuPerfil.vue'
import OInput from 'components/Input/OInput.vue'
import OButton from 'components/Button/OButton.vue'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { storeToRefs } from 'pinia'

const {isLoading} = storeToRefs (useUsuarioStore())
const { alterarSenhaUsuario } = useUsuarioStore()


const type = ref('password')



const senhaAtual = ref('')
const novaSenha = ref('')
const confirmarSenha = ref('')

const isValidate = ref(false)

const loading = ref(false)

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const slide = 'snap-start'

const sacola = inject('sacola')

const form = ref(null)

const handleClickModalSacola = () => {
  sacola.open()
    
}

const handleSubmit = async () => {
  await alterarSenhaUsuario(senhaAtual.value, novaSenha.value)
  senhaAtual.value = ''
  novaSenha.value = ''
  confirmarSenha.value = ''

  
}
</script>
