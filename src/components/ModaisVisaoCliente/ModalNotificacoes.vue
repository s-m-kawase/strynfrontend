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
      class="w-full "
      style="background-color: #f8f9fa"
    >
      <HeaderMobile
        title="Notificações"
        @click:close="close()"
        
      />
      <q-page-container >

          <q-list>
            <ItemNotificacao
              v-for="notificacao in notificacoes"
              :key="notificacao.id"
              :tipo_notificacao="notificacao.tipo_notificacao"
              :descricao_notificacao="notificacao.descricao_notificacao"
              :icone_notificacao="notificacao.icone_notificacao"
              :tempo_notificacao="notificacao.tempo_notificacao"
              
            />
          </q-list>

      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import { useNotificacoesStore } from 'src/stores/notificacoes/notificacoes.store'
import { storeToRefs } from 'pinia'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import ItemNotificacao from 'components/Notificacoes/ItemNotificacao.vue'


const {notificacoes} = storeToRefs(useNotificacoesStore());

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})



const slide = 'snap-start'

const sacola = inject('sacola')

const handleClickModalSacola = () => {
  sacola.open()
}

</script>
