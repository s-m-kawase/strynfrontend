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
      <HeaderMobile title="Redefinir senha" @click:close="close()" />
      <div class="mt-[84px] px-20">
        <q-form ref="form" @submit="onSubmit" class="form-login">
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

  

          <q-footer
            class="bg-white text-primary px-20 pt-8 pb-32 lg:max-w-[350px] lg:mx-auto"
          >
            <OButton
              :loading="load"
              size="lg"
              type="submit"
              primary
              class="w-full mt-40"
              >Redefinir senha</OButton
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

const typeLogin = ref('recuperar')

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
  if (usuario && errors.value.length === 0) {
    router.push({ name: 'cliente-login' })
  } else form.value.isInvalid()
  load.value = false
}
</script>

<style lang="sass" scoped></style>
