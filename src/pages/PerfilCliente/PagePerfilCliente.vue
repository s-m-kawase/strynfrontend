<template>
  <HeaderMobile title="Perfil" :showButton="false" />
  <q-page-container>
    <q-page :padding="false">
      <div class="p-20">
        <PerfilCard />
        <q-list class="mt-12">
          <ItemMenuPerfil
            nome_menu="Notificações"
            descricao_menu="Minha central de notificações"
            @click="handleNotificacoes"
          />
          <ItemMenuPerfil
            class="mt-6"
            icon="icon-credit-cards"
            nome_menu="Histórico de transação"
            descricao_menu="Meu histórico de compras"
            @click="handleClickModalHistorico"
          />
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
            <ItemMenuPerfil class="mt-6" nome_menu="Sair" :mostrar_descricao="false" />
          </div>
        </q-list>
      </div>
    </q-page>
  </q-page-container>
  <FooterMobile @openModalSacola="modalSacola.open()" />
</template>

<script setup>
import { ref, inject } from 'vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import HeaderMobile from 'components/VisaoCliente/HeaderMobile.vue'
import PerfilCard from 'src/components/PerfilCliente/PerfilCard.vue'
import ItemMenuPerfil from 'src/components/PerfilCliente/ItemMenuPerfil.vue'

const { modalSacola } = inject('modalSacola')

const {modalNotificacoes} = inject('modalNotificacoes');

const {modalTermos} = inject('modalTermos');

const {ModalHistorico} = inject('ModalHistorico');

const {modalMeusDados} = inject('modalMeusDados');

console.log(modalMeusDados)



const handleNotificacoes = () => {
  console.log('Notificações')
  modalNotificacoes.open()
}


const handleTermos = () => {
  console.log('Termos')
  modalTermos.open()
}

const handleClickModalHistorico = () => {
  console.log('historico')
  ModalHistorico.open()
}

const handleClickModalMeusDados = () => {
  console.log('Meus dados')
  modalMeusDados.open()
}
</script>
