<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
    :full-width="true"
    :full-height="true"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Meus Dados" @click:close="close()" />
      <q-page-container class="lg:max-w-[350px] lg:mx-auto">
        <q-page>
          <q-list class="p-20">
            <ItemMenuPerfil
              class="mt-6"
              nome_menu="Nome"
              @click="handleClickNome"
              icon="icon-single-user"
            />
            <ItemMenuPerfil
              class="mt-6"
              nome_menu="E-mail"
              @click="handleClickEmail "
              icon="icon-email-letter-mail-medium"
            />
            <ItemMenuPerfil
              class="mt-6"
              nome_menu="Senha"
              @click="handleClickSenha"
              icon="icon-lock-password-input"
            />
          </q-list>
        </q-page>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>

  <ModalAlterarNome
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalAlterarNome"
    :open="openModalAlterarNome"
    :close="closeModalAlterarNome"
  />
  <ModalAlterarEmail
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :state="stateModalAlterarEmail"
    :open="openModalAlterarEmail"
    :close="closeModalAlterarEmail"
  />
  <ModalModalAlterarSenha
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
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

const handleClickModalSacola = () => {
  modalSacola.open()
}


const slide = 'snap-start'
</script>
