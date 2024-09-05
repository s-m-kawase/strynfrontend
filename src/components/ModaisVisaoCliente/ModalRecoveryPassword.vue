<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    :class="{ 'height-footer': heightFooter }"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" style="background-color: #fff">
      <HeaderMobile title="Recuperar senha" @click:close="close()" />
      <q-page-container class="px-20 flex flex-col h-full">
        <q-form
          ref="form"
          v-show="typeLogin === 'recoveryPassword'"
          autofocus
          class="form-login flex flex-col h-full mt-24 mb-24"
          :rules="[(val) => !!val || 'Campo Obrigatorio']"
          @submit="onSubmit"
        >
          <OInput
            v-model="email"
            size="lg"
            label="E-mail"
            ref="login"
            type="email"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
          >
            <template v-slot:append>
              <q-icon name="close" @click="email = ''" class="cursor-pointer" />
            </template>
          </OInput>
          <OButton
            :loading="isLoading"
            size="lg"
            type="submit"
            primary
            class="w-full mt-auto"
            >Recuperar senha</OButton
          >
        </q-form>
        <div
          v-show="typeLogin === 'emailSent'"
          class="flex flex-col h-full mt-24 flex-nowrap"
        >
          <q-icon size="7.5rem" name="svguse:/icons.svg#icon-mail"></q-icon>
          <div class="mt-32">
            <h1 class="text-title-2 text-neutral-100">
              Por favor, verifique sua caixa de entrada de e-mail.
            </h1>
            <p class="text-paragraph-2 text-neutral-80 mt-12">
              Você receberá as instruções de redefinição de senha se sua conta
              estiver vinculada ao endereço de e-mail que você digitou
            </p>
          </div>
        </div>
      </q-page-container>
    </q-layout>
  </q-dialog>
</template>
<script setup>
import axios from 'axios'
import { onMounted, ref, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from 'src/stores/auth.store'
import { useUserStore } from 'src/stores/usuarios/user.store'

import { api } from 'src/boot/axios'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import OCheck from 'src/components/Checkbox/OCheck.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import gsap from 'gsap/dist/gsap'
import { Cookies } from 'quasar'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { store } from 'quasar/wrappers'
const { usuarioLogado } = storeToRefs(useUsuarioStore())

const form = ref(null)
const type = ref('password')
const login = ref(null)
const router = useRouter()
const route = useRoute()
const email = ref(null)
const senha = ref(null)
const formType = ref('recoveryPassword')
const load = ref(false)
const permanecerConectado = ref(true)
const dev = process.env.development

const { solicitarRecuperacaoSenha } = useUsuarioStore()

const { isLoading } = storeToRefs(useUsuarioStore())

const emits = defineEmits(['handleTypeLogin'])
const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
  heightFooter: { type: Boolean, default: true },
})

console.log(dev)

const typeLogin = ref('recoverPassword')

watch(
  () => props.state.open,
  (v) => {
    typeLogin.value = props.state.data.typeLogin
  },
  {
    immediate: true,
  }
)

watch(
  () => props.state.open,
  (v) => {
    typeLogin.value = props.state.data.typeLogin
  },
  {
    immediate: true,
  }
)

const handleTypeLogin = (type) => {
  typeLogin.value = type
}

const animationForm = () => {
  gsap.set('.form-login', {
    opacity: 0,
    y: 90,
  })
  gsap.to('.form-login', {
    opacity: 1,
    y: 0,
    ease: 'power1.out',
  })
  gsap.to('.letras', {
    rotate: 360,
    repeat: -1,
    ease: 'none',
    duration: 20,
  })
}
const data = ref({
  login: dev ? 'altamiro' : '',
  senha: dev ? 'Novadata123' : '',
})

watch(formType, async () => {
  await nextTick()
  data.value = {
    login: '',
    senha: '',
  }
  email.value = ''
  animationForm()
})

onMounted(() => {
  form.value?.focus()
  animationForm()
})

async function onSubmit() {
  if (!email.value) return
  const request = await solicitarRecuperacaoSenha(email.value)
  if (request.status === 204) {
    handleTypeLogin('emailSent')
    return
  }
  form.value.focus()
}
</script>

<style lang="sass" scoped></style>
