<template>
  <HeaderMobile title="Perfil" :showButton="false" :showArrow="false" />
  <q-page-container>
    <q-page :padding="false">
      <div class="p-20">
        <PerfilCard :user="user" :cliente="cliente" />
        <q-list class="mt-12">
          <template v-if="user.access && cliente">
            <ItemMenuPerfil
            class="mt-6"
            icon="icon-Documents"
            nome_menu="Meus dados"
            descricao_menu="Minhas informações da conta"
            @click="handleClickModalMeusDados"
            
          />
          <div class="mt-20">
            <ItemMenuPerfil class="mt-6" nome_menu="Termos de uso" :mostrar_descricao="false" icon="icon-documents-file-edit-pen"  @click="handleTermos" />
            <ItemMenuPerfil
              class="mt-6"
              icon="icon-document-ico"
              nome_menu="Politica de privacidade"
              :mostrar_descricao="false"
              @click="handleTermos"
            />
            <ItemMenuPerfil class="mt-6" nome_menu="Sair" :mostrar_descricao="false" icon="icon-Exit" :is_red="true" @logout="handleClickLogout"  />
          </div>
          </template>
         
        </q-list>
      </div>
    </q-page>
  </q-page-container>
</template>

<script setup>
import { ref, inject,  provide, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import PerfilCard from 'src/components/PerfilCliente/PerfilCard.vue'
import ItemMenuPerfil from 'src/components/PerfilCliente/ItemMenuPerfil.vue'
import { useAuthStore } from 'stores/auth.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import {useRoute, useRouter} from 'vue-router'
import { encode } from 'utils/crypto'
import { Cookies } from 'quasar'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'



const router = useRouter()

const {modalNotificacoes} = inject('modalNotificacoes');

const {modalTermos} = inject('modalTermos');

const {ModalHistorico} = inject('ModalHistorico');

const {modalMeusDados} = inject('modalMeusDados');

const { user } = storeToRefs(useAuthStore())

const {getCliente} = useUsuarioStore()

const {cliente} = storeToRefs(useUsuarioStore());

const {logout} = useAuthStore();

const {sacola} = storeToRefs(useSacolaStore());


const {restauranteAtual} = storeToRefs(useHomeClienteStore());



const handleNotificacoes = () => {
  modalNotificacoes.open()
}


const handleTermos = () => {
  modalTermos.open()
}

const handleClickModalHistorico = () => {
  ModalHistorico.open()
}

const handleClickModalMeusDados = () => {
  modalMeusDados.open()
}

async function redirectOnLogout() {
  window.location.href= `${restauranteAtual.value?.link_restaurante}`
}


async function handleClickLogout(isRed) {
  if(!isRed) return
  await logout()
  await redirectOnLogout()

}

onMounted(async () => {
  await getCliente()
})
</script>
