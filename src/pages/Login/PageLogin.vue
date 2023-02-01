<template>
  <q-layout class="grid place-items-center">
    <div class="login-container grid grid-cols-2 h-screen w-screen md:grid-cols-1">
      <div class="img-wrapper relative overflow-hidden md:hidden">
        <img class="w-full h-full object-cover" :src="imageLogin" />
      </div>

      <q-form ref="form" v-if="typeLogin === 'login'" method="post" action="" class="mx-auto my-auto form-login">
        <q-card class="!p-32 w-[27.75rem] flex flex-col xs:m-8">
          <h3 class="text-title-2 text-primary-pure !font-medium">
            Fazer login
          </h3>

          <p
            class="mt-8 text-paragraph-1 text-neutral-80 mb-32 dark:text-white/60"
          >
            Seja bem-vindo(a)!<br />
            Insira seu e-mail e senha para entrar em sua conta.
          </p>
          <OInput v-model="email" size="lg" label="E-mail" ref="login"></OInput>

          <OInput
            v-model="senha"
            :rules="[(val) => !!val || 'Campo Obrigatorio']"
            size="lg"
            label="Senha"
            :type="type"
            class="mt-24"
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
        </q-card>
      </q-form>

      <q-form ref="form" v-if="typeLogin === 'resetPassword'" class="mx-auto my-auto form-login">
        <q-card class="!p-32 w-[27.75rem] flex flex-col">
          <h3 class="text-title-2 text-primary-pure !font-medium">
            Esqueci minha senha
          </h3>

          <p
            class="mt-8 text-paragraph-1 text-neutral-80 mb-32 dark:text-white/60"
          >
            Preencha o campo abaixo que enviaremos uma nova senha para o seu e-mail.
          </p>
          <OInput v-model="email" size="lg" label="E-mail" ref="login"></OInput>

          <OButton
            :loading="load"
            size="lg"
            type="submit"
            primary
            class="w-full mt-40"
            @click="handleTypeLogin('emailSent')"
            >Redefinir senha</OButton
          >
          <OButton
            :loading="load"
            size="lg"
            type="submit"
            tertiary
            class="w-full mt-8 !text-neutral-80"
            @click="handleTypeLogin('login')"
            >Voltar ao login</OButton
          >
        </q-card>
      </q-form>

      <q-form ref="form" v-if="typeLogin === 'emailSent'" class="mx-auto my-auto form-login">
        <q-card class="!p-32 w-[27.75rem] flex flex-col">
          <h3 class="text-title-2 text-primary-pure !font-medium">
            E-mail enviado!
          </h3>

          <p
            class="mt-8 text-paragraph-1 text-neutral-80 mb-40 dark:text-white/60"
          >
          Sua senha foi redefinida com sucesso! Verifique seu e-mail e faça seu login. 
          </p>

          <OButton
            :loading="load"
            size="lg"
            type="submit"
            primary
            class="w-full"
            @click="handleTypeLogin('login')"
            >Fazer login</OButton
          >
        </q-card>
      </q-form>
    </div>
  </q-layout>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
import OInput from 'src/components/Input/OInput.vue'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import OCheck from 'src/components/Checkbox/OCheck.vue'
// import gsap from 'gsap/dist/gsap'
import imageLogin from 'src/assets/img/bg-login.png'

const form = ref(null)
const type = ref('password')
const login = ref(null)
const router = useRouter()
const load = ref(false)
const permanecerConectado = ref(true)
const dev = process.env.development

const typeLogin = ref('login')

const handleTypeLogin = (type) => {
  typeLogin.value = type 
}

// const data = ref({
//   login: dev ? 'emanuel2' : '',
//   senha: dev ? 'papa1539' : '',
// })
</script>

<style lang="sass">
.img-wrapper
  background: blue
</style>
