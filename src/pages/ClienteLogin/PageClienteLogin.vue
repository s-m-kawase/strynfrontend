<template>
  <q-layout class="grid place-items-center">
    <div
      class="login-container grid grid-cols-2 h-screen w-screen md:grid-cols-1"
    >
      <div class="img-wrapper relative overflow-hidden">
        <img class="w-full h-full object-cover" :src="imageLogin" />
      </div>
      <div class="bg-white px-20 py-[1.375rem]">
        <div class="login-header">
          <div>
            <q-icon  name="svguse:/icons.svg#icon-usen-enter-login">

</q-icon>
          </div>
         
          <h3 class="text-title-11 text-neutral-100 !font-medium">
            Faça login ou crie em sua conta
          </h3>
          <OButton
        :loading="load"
        size="lg"
        type="submit"
        primary
        class="w-full mt-40"
        >Entrar na conta</OButton
      >
        </div>
      </div>
    </div>
  </q-layout>
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'src/boot/axios'
import { useAuthStore } from 'src/stores/auth.store'
import { useUserStore } from 'src/stores/usuarios/user.store'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import OCheck from 'src/components/Checkbox/OCheck.vue'
import imageLogin from 'src/assets/img/bg-login.png'
import gsap from 'gsap/dist/gsap'
const { getUser } = useUserStore()

const form = ref(null)
const type = ref('password')
const login = ref(null)
const router = useRouter()
const email = ref(null)
const senha = ref(null)
const formType = ref('login')
const load = ref(false)
const permanecerConectado = ref(true)
const dev = process.env.development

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
  form.value.focus()
  animationForm()
})

async function onSubmit() {
  load.value = true
  const authStore = useAuthStore()
  const logged = await authStore.login(data.value.login, data.value.senha)
  if (logged) {
    getUser()
    router.push({ name: 'admin' })
  }

  // else form.value.isInvalid()
  load.value = false
}
</script>

<style lang="sass"></style>
