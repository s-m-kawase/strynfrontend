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
      <q-page-container class="px-20 flex flex-col h-full">
        <q-form
          ref="form"
          autofocus
          :rules="[(val) => !!val || 'Campo Obrigatorio']"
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
            :rules="[
              (val) => !!val || 'Campo Obrigatorio'
            ]"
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
                @click="$emit('handleTypeLogin', 'login')"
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
import { storeToRefs } from 'pinia'
import { api } from 'src/boot/axios'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import gsap from 'gsap/dist/gsap'
import { isObject } from '@vueuse/core'
const { getUser } = useUserStore()

const form = ref(null)
const type = ref('password')
const router = useRouter()
const formType = ref('register')
const load = ref(false)
const dev = process.env.development


const hasCPFError = computed (() => {
  if(!errorsObj.value?.cpf) return false
  return !!errorsObj.value.cpf?.length
})

const hasEmailError = computed (() => {
  if(!errorsObj.value?.username) return false
  return !!errorsObj.value.username?.length
})

const hasPasswordError = computed (() => {
  if(!errorsObj.value?.password) return false
  return !!errorsObj.value.password?.length
})

const { createUser } = useUsuarioStore()

const route = useRoute()

const { novoCliente, errorsObj, isLoading } = storeToRefs(useUsuarioStore())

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

const typeLogin = ref('')

watch(
  () => props.state.open,
  (v) => {
    typeLogin.value = props.state.data.typeLogin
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
  const usuario = await createUser()

  console.log(usuario)
  if (!usuario.data.success) {
    // form.value.focus()
    return
  }

  emits('handleTypeLogin', 'login')
}
</script>

<style lang="sass" scoped></style>
