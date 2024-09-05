<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Meus Dados" @click:close="close()" />
      <q-page-container>
        <q-list class="p-20">
          <ItemMenuPerfil
            nome_menu="Nome"
            @click="handleClickNome"
            icon="icon-single-user"
          />
          <ItemMenuPerfil
          class="mt-6"
            nome_menu="Usuário"
            @click="handleClickUsername"
            icon="icon-single-user"
          />
          <ItemMenuPerfil
            class="mt-6"
            nome_menu="E-mail"
            @click="handleClickEmail"
            icon="icon-email-letter-mail-medium"
          />
          <ItemMenuPerfil
            class="mt-6"
            nome_menu="Senha"
            @click="handleClickSenha"
            icon="icon-lock-password-input"
          />
        </q-list>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>

  <ModalAlterarNome
    :state="stateModalAlterarNome"
    :open="openModalAlterarNome"
    :close="closeModalAlterarNome"
  />
  <ModalAlterarUsername
    :state="stateModalAlterarUsername"
    :open="openModalAlterarUsername"
    :close="closeModalAlterarUsername"
  />
  <ModalAlterarEmail
    :state="stateModalAlterarEmail"
    :open="openModalAlterarEmail"
    :close="closeModalAlterarEmail"
  />
  <ModalModalAlterarSenha
    :state="stateModalAlterarSenha"
    :open="openModalAlterarSenha"
    :close="closeModalAlterarSenha"
  />
</template>

<script setup>
import { inject, ref, provide } from 'vue'
import useModal from 'src/composables/useModal'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import ItemMenuPerfil from 'components/PerfilCliente/ItemMenuPerfil.vue'
import ModalAlterarNome from 'components/MeusDados/ModalAlterarNome.vue'
import ModalAlterarEmail from 'components/MeusDados/ModalAlterarEmail.vue'
import ModalModalAlterarSenha from 'components/MeusDados/ModalAlterarSenha.vue'
import ModalAlterarUsername from 'components/MeusDados/ModalAlterarUsername.vue'

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const {
  state: stateModalAlterarNome,
  open: openModalAlterarNome,
  close: closeModalAlterarNome,
  setState: setStateModalAlterarNome,
} = useModal()

const {
  state: stateModalAlterarEmail,
  open: openModalAlterarEmail,
  close: closeModalAlterarEmail,
  setState: setStateModalAlterarEmail,
} = useModal()

const {
  state: stateModalAlterarSenha,
  open: openModalAlterarSenha,
  close: closeModalAlterarSenha,
  setState: setStateModalAlterarSenha,
} = useModal()

const {
  state: stateModalAlterarUsername,
  open: openModalAlterarUsername,
  close: closeModalAlterarUsername,
  setState: setStateModalAlterarUsername,
} = useModal()

provide('modalAlterarNome', {
  modalAlterarNome: {
    state: stateModalAlterarNome,
    open: openModalAlterarNome,
    close: closeModalAlterarNome,
    setState: setStateModalAlterarNome,
  },
})
provide('modalAlterarEmail', {
  modalAlterarEmail: {
    state: stateModalAlterarEmail,
    open: openModalAlterarEmail,
    close: closeModalAlterarEmail,
    setState: setStateModalAlterarEmail,
  },
})
provide('modalAlterarSenha', {
  modalAlterarSenha: {
    state: stateModalAlterarSenha,
    open: openModalAlterarSenha,
    close: closeModalAlterarSenha,
    setState: setStateModalAlterarSenha,
  },
})

provide('modalAlterarUsername', {
  modalAlterarUsername: {
    state: stateModalAlterarUsername,
    open: openModalAlterarUsername,
    close: closeModalAlterarUsername,
    setState: setStateModalAlterarUsername,
  },
})

const modalSacola = inject('modalSacola')

const handleClickNome = () => {
  openModalAlterarNome()
}

const handleClickEmail = () => {
  openModalAlterarEmail()
}

const handleClickSenha = () => {
  openModalAlterarSenha()
}

const handleClickUsername = () => {
  openModalAlterarUsername()
}

const handleClickModalSacola = () => {
  modalSacola.open()
}

const slide = 'snap-start'
</script>
