<template>
  <HeaderMobile title="Perfil" :showButton="false" :showArrow="false" />
  <q-page-container>
    <q-page :padding="false">
      <div class="p-20">
        <PerfilCard
          :user="user"
          :usuario_logado="usuarioLogado"
        />
        <q-list class="mt-12">
          <template v-if="user.access && usuarioLogado">
            <ItemMenuPerfil
              class="mt-6"
              icon="icon-Documents"
              nome_menu="Meus dados"
              descricao_menu="Minhas informações da conta"
              @click="handleClickModalMeusDados"
            />
            <div class="mt-20">
              <ItemMenuPerfil
                class="mt-6"
                nome_menu="Termos de uso"
                :mostrar_descricao="false"
                icon="icon-documents-file-edit-pen"
                @click="handleTermos"
              />
              <ItemMenuPerfil
                class="mt-6"
                icon="icon-document-ico"
                nome_menu="Politica de privacidade"
                :mostrar_descricao="false"
                @click="handleTermos"
              />
              <ItemMenuPerfil
                class="mt-6"
                nome_menu="Sair"
                :mostrar_descricao="false"
                icon="icon-Exit"
                :is_red="true"
                @logout="handleClickLogout"
              />
            </div>
          </template>
        </q-list>
      </div>
    </q-page>
  </q-page-container>

  <ModalAlterarFotoPerfil 
    :state="stateModalAlterarFotoPerfil"
    :open="openModalAlterarFotoPerfil"
    :close="closeModalAlterarFotoPerfil"
  />
</template>

<script setup>
import { ref, inject, provide, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import PerfilCard from 'src/components/PerfilCliente/PerfilCard.vue'
import ItemMenuPerfil from 'src/components/PerfilCliente/ItemMenuPerfil.vue'
import { useAuthStore } from 'stores/auth.store'
import { useUsuarioStore } from 'stores/usuarios/usuarios.store'
import { useRoute, useRouter } from 'vue-router'
import { encode } from 'utils/crypto'
import { Cookies } from 'quasar'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'
import ModalPhotoUpload from 'src/components/ModaisVisaoAdm/ModalPhotoUpload.vue'
import useModal from 'composables/useModal'
import ModalAlterarFotoPerfil from 'src/components/ModaisVisaoCliente/ModalAlterarFotoPerfil.vue'


const router = useRouter()
const route = useRoute()


const { modalNotificacoes } = inject('modalNotificacoes')
const { modalTermos } = inject('modalTermos')
const { ModalHistorico } = inject('ModalHistorico')
const { modalMeusDados } = inject('modalMeusDados')

const { user } = storeToRefs(useAuthStore())
const { getUsuarioLogado, trocarFotoPerfil, alterarSenhaUsuario } = useUsuarioStore()
const { usuarioLogado, senha } = storeToRefs(useUsuarioStore())
const { restauranteAtual } = storeToRefs(useHomeClienteStore())



const {
  state: stateModalAlterarFotoPerfil,
  open: openModalAlterarFotoPerfil,
  close: closeModalAlterarFotoPerfil,
  setState: setStateModalAlterarFotoPerfil,
} = useModal()

provide('modalAlterarFotoPerfil', {
  modalAlterarFotoPerfil: {
    state: stateModalAlterarFotoPerfil,
    open: openModalAlterarFotoPerfil,
    close: closeModalAlterarFotoPerfil,
    setState: setStateModalAlterarFotoPerfil,
  },
})

provide('trocarFotoPerfil', trocarFotoPerfil)

provide('alterarSenhaUsuario', alterarSenhaUsuario)

provide('senha', senha)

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

function handleClickLogout(isRed) {
  const auth = useAuthStore()
  auth.logout()
  window.location.reload()
  // router.push({ name: 'login', params: route.params })
}

onMounted(async () => {
  await getUsuarioLogado()
})
</script>
