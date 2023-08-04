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
      <HeaderMobile title="Cadastro" @click:close="close()" />
      <div class="mt-[84px] px-20">
        <q-form ref="form" @submit="onSubmit" class="form-login">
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
            v-model="novoCliente.username"
            size="lg"
            label="Nome de usuário"
            ref="login"
            type="text"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.username = ''"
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
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.cpf = ''"
                class="cursor-pointer"
              />
            </template>
          </OInput>
          <OInput
            v-model="novoCliente.celular"
            size="lg"
            label="Telefone"
            ref="login"
            class="mt-20"
            mask="(##) #####-####"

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
            class="mt-20"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
          >
            <template v-slot:append>
              <q-icon
                name="close"
                @click="novoCliente.email = ''"
                class="cursor-pointer"
              />
            </template>
          </OInput>
          <OInput
            v-model="novoCliente.password"
            size="lg"
            label="Senha"
            :type="type"
            :rules="[(val) => !val ? 'Campo Obrigatorio' : errors?.password || errors?.password[0]]"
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
          <div class="flex flex-col items-center mt-32">
            <p class="text-paragraph-6 text-neutral-75">
              Já tem uma conta?
              <span
                class="text-primary-pure font-normal cursor-pointer"
                @click="$emit('handleTypeLogin', 'login')"
                >Entrar</span
              >
            </p>
            <template v-if="errors">
            <p class="text-paragraph-6 text-alert-error-10" v-for="error in errors" :key="error">{{ error }}</p>
          </template>
          </div>

          <q-footer
            class="bg-white text-primary px-20 pt-8 pb-32 lg:max-w-[350px] lg:mx-auto"
          >
            <OButton
              :loading="load"
              size="lg"
              type="submit"
              primary
              class="w-full mt-40"
              >Criar sua conta</OButton
            >
          </q-footer>
        </q-form>
      </div>
    </q-layout>
  </q-dialog>
</template>
<script setup>
import axios from 'axios'
import { onMounted, ref, watch, nextTick } from 'vue'
import { useRouter ,useRoute} from 'vue-router'
import { useAuthStore } from 'src/stores/auth.store'
import { useUserStore } from 'src/stores/usuarios/user.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { storeToRefs } from 'pinia'
import { api } from 'src/boot/axios'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import gsap from 'gsap/dist/gsap'
const { getUser } = useUserStore()

const form = ref(null)
const type = ref('password')
const router = useRouter()
const formType = ref('login')
const load = ref(false)
const dev = process.env.development

const { createUser } = useUsuarioStore()

const route = useRoute()

const { novoCliente, errors } = storeToRefs(useUsuarioStore())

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

const typeLogin = ref('login')

const handleTypeLogin = (type) => {
  typeLogin.value = type
}

const validadeCpf = (val) => {
  if (!val) return 'Campo Obrigatorio'
  if (val.length < 14) return 'CPF invalido'
  return true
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

watch(formType, async () => {
  await nextTick()
  novoCliente.value = {
    nome_cliente: '',
    cpf: '',
    celular: '',
    email: '',
    username: '',
    password: '',
  }

  animationForm()
})



onMounted(() => {
  form.value?.focus()
  animationForm()
})

async function onSubmit() {
  load.value = true
  const usuario = await createUser()
  if (usuario && errors.value?.length === 0) {
    router.push({ name: 'cliente-login' })
  } 
  // else form.value.isInvalid()
  load.value = false
}
</script>

<style lang="sass" scoped></style>
