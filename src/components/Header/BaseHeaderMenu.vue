<template>
  <q-menu class="overflow-x-hidden">
    <p class="px-16 pt-10 text-paragraph-2 text-start opacity-70 pb-8">
      Seja Bem Vindo(a),<span class="capitalize">Qualquer um</span>
    </p>
    <q-separator />
    <q-list padding class="select-none min-w-[200px]">
      <q-item tag="label">
        <q-item-section avatar class="flex items-center flex-row">
          <!-- <q-toggle v-model="darkMode"></q-toggle> -->
          <p class="text-paragraph-5" @click="logout">Sair</p>
        </q-item-section>
        <!-- <q-item-section avatar class="">
          <q-icon name="logout"></q-icon>
        </q-item-section> -->
      </q-item>
    </q-list>
  </q-menu>
</template>

<script setup>
import { ref, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useDarkMode } from 'src/stores/darkMode'
import { useAuthStore } from 'src/stores/auth.store'
import { useRouter } from 'vue-router'
import OInput from 'src/components/Input/OInput.vue'

const auth = useAuthStore()

const router = useRouter()

const dark = useDarkMode()

async function logout() {
  auth.logout()
  router.push({ name: 'login' })
}
const { darkMode } = storeToRefs(dark)
</script>

<style lang="sass" scoped></style>
