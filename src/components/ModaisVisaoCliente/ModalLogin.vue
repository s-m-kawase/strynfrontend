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
      <HeaderMobile :title="tituloModal" @click:close="close()" />
      <q-page-container class="px-20 flex flex-col h-full">
        <q-form
          ref="form"
          v-if="typeScreen === 'login'"
          class="form-login flex flex-col h-full flex-nowrap mt-24 mb-24"
          @submit="onSubmit"
        >
          <OInput
            v-model="data.login"
            size="lg"
            label="Login"
            ref="login"
            type="text"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="data.login = ''"
                class="cursor-pointer"
              />
            </template>
          </OInput>
          <OInput
            v-model="data.senha"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            size="lg"
            label="Senha"
            :type="type"
            class="mt-8"
          >
            <template #append>
              <OButton
                class="!w-32 !h-32 !p-0 !min-h-0"
                size="sm"
                tertiary
                icon="visibility"
                :rules="[(val) => !!val || 'Campo Obrigatorio']"
                @click="
                  type === 'password' ? (type = 'text') : (type = 'password')
                "
              >
              </OButton>
            </template>
          </OInput>
          <div class="flex flex-col items-center">
            <span
              class="text-paragraph-8 mt-0 hover:underline text-primary-pure"
              @click="handleTypeLogin('recoveryPassword')"
            >
              Esqueceu sua senha?
            </span>

            <p class="text-paragraph-6 mt-16 text-neutral-75">
              Não tem uma conta?
              <span
                class="text-primary-pure font-normal cursor-pointer"
                @click="handleTypeLogin('register')"
                >Cadastrar</span
              >
            </p>
          </div>
          <div class="mt-auto pt-32">
            <OButton
              :loading="load"
              size="lg"
              type="submit"
              primary
              class="w-full"
              >Entrar</OButton
            >
          </div>
        </q-form>
        <q-form
          v-else-if="typeScreen === 'register'"
          ref="form"
          class="form-login flex flex-col flex-nowrap h-full mt-24 mb-24"
          @submit="onSubmit"
        >
          <OInput
            v-model="novoCliente.nome_cliente"
            size="lg"
            label="Nome Completo"
            ref="login"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            type="text"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.nome_cliente = ''"
                class="cursor-pointer"
              />
            </template>
          </OInput>

          <OInput
            v-model="novoCliente.cpf"
            size="lg"
            label="CPF"
            ref="login"
            mask="###.###.###-##"
            lazy-rules
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            class="mt-8"
            :error="hasCPFError"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.cpf = ''"
                class="cursor-pointer"
              />
            </template>
            <template v-slot:error> {{ errorsObj.cpf }} </template>
          </OInput>
          <OInput
            v-model="novoCliente.celular"
            size="lg"
            label="Telefone"
            ref="login"
            class="mt-8"
            mask="(##) #####-####"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.celular = ''"
                class="cursor-pointer"
              />
            </template>
          </OInput>
          <OInput
            v-model="novoCliente.email"
            type="email"
            size="lg"
            label="E-mail"
            ref="login"
            class="mt-8"
            :error="hasEmailError"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.email = ''"
                class="cursor-pointer"
              />
            </template>
            <template v-slot:error> Esse E-mail já foi registrado. </template>
          </OInput>
          <OInput
            v-model="novoCliente.password"
            size="lg"
            label="Senha"
            class="mt-8"
            :type="type"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            :error="hasPasswordError"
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
            <template v-slot:error> {{ errorsObj.password }} </template>
          </OInput>
          <div class="flex flex-col items-center mt-32">
            <p class="text-paragraph-6 text-neutral-75">
              Já tem uma conta?
              <span
                class="text-primary-pure font-normal cursor-pointer"
                @click="handleTypeLogin('login')"
                >Entrar</span
              >
            </p>
          </div>

          <div class="mt-auto pt-32">
            <OButton
              :loading="isLoading"
              size="lg"
              type="submit"
              primary
              class="w-full"
              >Criar sua conta</OButton
            >
          </div>
        </q-form>
        <q-form
          v-else-if="typeScreen === 'recoveryPassword'"
          ref="form"
          class="form-login flex flex-col h-full mt-24 mb-24"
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
          v-else-if="typeScreen === 'emailSent'"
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
        <q-form
          v-else-if="typeScreen === 'newPassword'"
          ref="form"
          class="form-login flex flex-col h-full mt-24 mb-24"
          @submit="onSubmitNewPassword"
        >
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
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            size="lg"
            label="Confirmar senha"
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
            :loading="isLoading"
            size="lg"
            type="submit"
            primary
            class="w-full mt-auto"
            >Redefinir senha</OButton
          >
        </q-form>
      </q-page-container>
    </q-layout>
  </q-dialog>
</template>
<script setup>
import axios from 'axios'
import { onMounted, ref, watch, nextTick, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from 'src/stores/auth.store'
import { useUserStore } from 'src/stores/usuarios/user.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import gsap from 'gsap/dist/gsap'
import { Cookies } from 'quasar'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useTelaLoginStore } from 'src/stores/tela_login.store'

const form = ref(null)
const type = ref('password')
const login = ref(null)
const router = useRouter()
const route = useRoute()
const email = ref(null)
const senha = ref(null)
const load = ref(false)
const permanecerConectado = ref(true)
const dev = process.env.development
const novaSenha = ref(null)
const confirmarSenha = ref(null)
const { uid, token } = route.params

const { getUser } = useUserStore()
const { createUser, solicitarRecuperacaoSenha, redefinirSenhaUsuario } =
  useUsuarioStore()
const { sacola } = storeToRefs(useSacolaStore())
const { novoCliente, errorsObj, isLoading, usuarioLogado } = storeToRefs(
  useUsuarioStore()
)
const { setTypeScreen } = useTelaLoginStore()

const { typeScreen } = storeToRefs(useTelaLoginStore())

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

const handleTypeLogin = (type) => {
  setTypeScreen(type)
}

const tituloModal = computed(() => {
  if (typeScreen.value === 'login') return 'Entrar'
  else if (typeScreen.value === 'register') return 'Cadastro'
  else if (typeScreen.value === 'recoveryPassword') return 'Redefinir senha'
  else if (typeScreen.value === 'newPassword') return 'Nova senha'
  else
  return ''
})

const hasCPFError = computed(() => {
  if (!errorsObj.value?.cpf) return false
  return !!errorsObj.value.cpf?.length
})

const hasEmailError = computed(() => {
  if (!errorsObj.value?.username) return false
  return !!errorsObj.value.username?.length
})

const hasPasswordError = computed(() => {
  if (!errorsObj.value?.password) return false
  return !!errorsObj.value.password?.length
})

const animationForm = () => {
  gsap.set('.form-login', {
    opacity: 0,
    x: 90,
  })
  gsap.to('.form-login', {
    opacity: 1,
    x: 0,
    ease: 'power1.out',
  })
}
const data = ref({
  login: dev ? 'admin@novadata.com' : '',
  senha: dev ? '123' : '',
})

watch(typeScreen, async () => {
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

async function onSubmitLogin() {
  load.value = true
  const authStore = useAuthStore()
  const logged = await authStore.login(data.value.login, data.value.senha)
  if (logged) {
    console.log(usuarioLogado.value.usuario)
    getUser()
    Cookies.remove('cliente_nao_identificado')
    Cookies.remove('id_pedido')
    router.push({ name: 'admin' })
    if (
      !usuarioLogado.value?.usuario?.is_staff &&
      route.params.restaurante &&
      route.params.cardapio
    ) {
      router.push({ name: 'cardapio-cliente', params: route.params })
    } else {
      router.push({ name: 'admin' })
    }

    sacola.value = null
  } else form.value.validate()
  load.value = false
}

async function onSubmitRegister() {
  load.value = true
  const usuario = await createUser()

  console.log(usuario)
  if (!usuario.data.success) {
    // form.value.focus()
    return
  }

  emits('handleTypeLogin', 'login')
  load.value = false
}

async function onSubmitRecoveyPassword() {
  if (!email.value) return
  load.value = true
  const request = await solicitarRecuperacaoSenha(email.value)
  if (request.status === 204) {
    load.value = false
    handleTypeLogin('emailSent')
    return
  }

  form.value.focus()
}

async function onSubmitNewPassword() {
  if (!novaSenha.value || !confirmarSenha.value) return
  load.value = true
  const request = await redefinirSenhaUsuario(
    uid,
    token,
    novaSenha.value,
    confirmarSenha.value
  )
  if (request.status === 204) {
    load.value = false
    handleTypeLogin('login')
    router.push({
      name: 'login',
      params: {
        cardapio: route.params?.cardapio,
        restaurante: route.params?.restaurante,
      },
    })

    return
  }
  
  form.value.focus()
}

async function onSubmit() {
  if (typeScreen.value === 'login') {
    onSubmitLogin()
  } else if (typeScreen.value === 'register') {
    onSubmitRegister()
  } else if (typeScreen.value === 'recoveryPassword') {
    onSubmitRecoveyPassword()
  }
}
</script>

<style lang="sass" scoped></style>
