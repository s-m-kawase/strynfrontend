<template>
  <div class="cupom-container pt-48">
    <div class="main-container">
      <div class="border border-neutral-30 rounded-md overflow-hidden bg-white">
        <div class="border-b border-neutral-30">
          <the-header-cupom @click:open="handleClickOpenModal" />
        </div>

        <div class="p-24">
            <TabelaCupom @click:editar="(id) => handleOpenEditModal(id)" @click:delete="(id,name)=> openModalDeleteProduct(id,name)" />
        </div>
      </div>
    </div>
  </div>
  <ModalCupomCreate
    ref="modal"
    :position="position"
    v-model="modalCupomCreateIsOpen"
  />
  <ModalCupomEdit
    ref="modal"
    :position="position"
    v-model="modalCupomEditIsOpen"
  />
</template>

<script setup>
import { ref, onMounted, watch, provide, computed } from 'vue'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import TheHeaderCupom from 'src/components/Cupom/TheHeaderCupom.vue'
import { useModalStore } from 'src/stores/modal/useModal.store'
import ModalCupomCreate from 'src/components/ModaisVisaoAdm/ModalCupomCreate.vue'
import ModalCupomEdit from 'src/components/ModaisVisaoAdm/ModalCupomEdit.vue'
import TabelaCupom from 'components/Cupom/TabelaCupom.vue'
import ModalConfirm from 'components/ModaisVisaoCliente/ModalConfirm.vue'

const { openCupomCreateModal, openCupomEditModal } = useModalStore()
const { position, modalCupomCreateIsOpen, modalCupomEditIsOpen } = storeToRefs(useModalStore())

const idAtivo = ref(null)

const $q = useQuasar()

provide('openCupomCreateModal', openCupomCreateModal)


const handleClickOpenModal = () => {
  openCupomCreateModal()
}


const handleOpenEditModal = (id) => {
  idAtivo.value = id
  openCupomEditModal()
}


function openModalDeleteProduct(id, name){
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Remover Cupom',
      text: `Deseja remover o cupom ${name}?`,
      persistent: true,
    },
  })
    .onOk(async () => {
      console.log(id)
    })
    .onCancel(async () => {})
}

</script>

<style lang="sass" scoped>

body
  --top-size-cupom: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.cupom-page-container
  // margin-left: var(--Nv0-sidebar-width)
  min-height: calc(100vh - var(--top-size))
  padding-bottom: var(--bottom-size) !important
  .titulo
    margin-left: .75rem
    color: rgb(var(--neutral-100))
    font-weight: 300 !important
  .subtitulo
    color: rgb(var(--neutral-75))
    font-weight: 300 !important


</style>



