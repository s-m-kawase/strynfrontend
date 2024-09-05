<template>
  <q-layout class="grid min-h-screen ">
    <div
      class="login-container grid h-screen w-screen grid-cols-1 lg:max-w-[350px] lg:mx-auto"
    >
      <div class="img-wrapper relative overflow-hidden">
        <img class="w-full h-full object-cover" :src="imageLogin" />
      </div>
      <div class="bg-white px-20 py-[1.375rem] flex flex-col justify-center">
        <div class="login-header">
          <div
            class="bg-primary-pure-10 w-32 h-32 grid place-items-center rounded-md"
          >
            <q-icon
              name="svguse:/icons.svg#icon-usen-enter-login"
              size="24px"
            />
          </div>

          <h3 class="text-title-11 text-neutral-100 !font-light mt-24">
            Faça login ou crie em sua conta
          </h3>
        </div>

        <OButton
          :loading="load"
          size="lg"
          type="submit"
          primary
          class="w-full mt-24"
          @click="handleTypeLogin('register')"
          >Criar uma conta</OButton
        >
        <OButton
          :loading="load"
          size="lg"
          type="submit"
          secondary
          class="w-full mt-16"
          @click="handleTypeLogin('login')"
          >Entrar</OButton
          
        >
        <OButton
          :loading="load"
          size="lg"
          type="submit"
          tertiary
          class="w-full mt-16"
          :to="{name: 'cardapio-cliente',  params: $route.params }"
          >Continue sem logar</OButton
          
        >
      </div>
    </div>
  </q-layout>
  <ModalLogin
    :state="stateModalLogin"
    :open="openModalLogin"
    :close="closeModalLogin"
    @handleTypeLogin="handleTypeLogin"
  />
  <!-- <ModalRegister
    :state="stateModalRegister"
    :open="openModalRegister"
    :close="closeModalRegister"
    @handleTypeLogin="handleTypeLogin"
  /> -->
</template>

<script setup>
import axios from 'axios'
import { onMounted, ref, watch, nextTick, provide } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'src/boot/axios'
import { useAuthStore } from 'src/stores/auth.store'
import { useUserStore } from 'src/stores/usuarios/user.store'
import useModal from 'src/composables/useModal'
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import OCheck from 'src/components/Checkbox/OCheck.vue'
import imageLogin from 'src/assets/img/bg-login.png'
import ModalLogin from 'components/ModaisVisaoCliente/ModalLogin.vue'
import ModalRegister from 'components/ModaisVisaoCliente/ModalRegister.vue'
import gsap from 'gsap/dist/gsap'



const form = ref(null)
const type = ref('password')
const router = useRouter()
const email = ref(null)
const formType = ref('login')
const load = ref(false)
const dev = process.env.development

console.log(dev)


const typeScreen = ref('login')

const handleTypeLogin = (type) => {
  typeScreen.value = type
  openModalLogin({data: {typeScreen: typeScreen.value}})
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

const {
  state: stateModalLogin,
  open: openModalLogin,
  close: closeModalLogin,
  setState: setStateModalLogin,
} = useModal()

// const {
//   state: stateModalRegister,
//   open: openModalRegister,
//   close: closeModalRegister,
//   setState: setStateModalRegister,
// } = useModal()

provide('ModalLogin', {
  ModalLogin: {
    state: stateModalLogin,
    open: openModalLogin,
    close: closeModalLogin,
    setState: setStateModalLogin,
  },
})

// provide('ModalRegister', {
//   ModalRegister: {
//     state: stateModalRegister,
//     open: openModalRegister,
//     close: closeModalRegister,
//     setState: setStateModalRegister,
//   },
// })

setStateModalLogin({name: 'login'})

// setStateModalRegister({name: 'register'})



</script>

<style lang="sass" scoped>

.login-container
  grid-template-rows: repeat(2, 50vh)
</style>
