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
      <HeaderMobile title="Entrar" @click:close="close()" />
      <div class="mt-[84px] px-20">
        <q-form
          ref="form"
          v-if="typeLogin === 'login'"
          @submit="onSubmit"
          class="form-login"
          :rules="[(val) => !!val || 'Campo Obrigatorio']"
        >
          <OInput v-model="data.login" size="lg" label="E-mail" ref="login">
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
            class="mt-16"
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
            <a
              href="#"
              class="text-paragraph-8 mt-0 hover:underline text-primary-pure"
              @click="handleTypeLogin('resetPassword')"
            >
              Esqueceu sua senha?
            </a>

            <p class="text-paragraph-6 mt-16 text-neutral-75">
              Não tem uma conta?
              <span class="text-primary-pure font-normal cursor-pointer" @click="$emit('handleTypeLogin','register')">Cadastrar</span>
            </p>
          </div>
          <!-- <q-card class="!p-32 lg:w-[27.75rem] flex flex-col xs:m-8">
          <a
            href="#"
            class="text-paragraph-3 mt-0 hover:underline text-neutral-80 dark:text-white/60"
            @click="handleTypeLogin('resetPassword')"
          >
            Esqueceu sua senha?
          </a>
          <OCheck
            size="md"
            v-model="permanecerConectado"
            label="Permanecer conectado"
            class="mt-24 !text-neutral-60 dark:text-white/60"
            style="--neutral-100: var(--neutral-80)"
          ></OCheck>
          <OButton
            :loading="load"
            size="lg"
            type="submit"
            primary
            class="w-full mt-40"
            >Entrar na conta</OButton
          >
        </q-card> -->
          <q-footer
            class="bg-white text-primary px-20 pt-8 pb-32 lg:max-w-[350px] lg:mx-auto"
          >
            <OButton
              :loading="load"
              size="lg"
              type="submit"
              primary
              class="w-full mt-40"
              >Entrar</OButton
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
const { getUser } = useUserStore()
const {sacola } = storeToRefs(useSacolaStore())

const form = ref(null)
const type = ref('password')
const login = ref(null)
const router = useRouter()
const route = useRoute()
const email = ref(null)
const senha = ref(null)
const formType = ref('login')
const load = ref(false)
const permanecerConectado = ref(true)
const dev = process.env.development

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

const typeLogin = ref('login')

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
  load.value = true
  const authStore = useAuthStore()
  const logged = await authStore.login(data.value.login, data.value.senha)
  if (logged) {
    getUser()
    Cookies.remove('cliente_nao_identificado')
    Cookies.remove('id_pedido')
    router.push({ name: 'cardapio-cliente', params: route.params })
    sacola.value = null

  }

  // else form.value.isInvalid()
  load.value = false
}
</script>

<style lang="sass" scoped></style>
