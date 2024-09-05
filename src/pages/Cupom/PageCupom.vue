<template>
  <div class="cupom-container pt-48">
    <div class="main-container">
      <div
        class="border border-neutral-30 rounded-md overflow-hidden bg-white"
        v-if="!loading.inicial"
      >
        <div class="border-b border-neutral-30">
          <the-header-cupom @click:open="handleClickOpenModal" />
        </div>

        <div class="p-24">
          <TabelaCupom
            :rows="cupons"
            :columns="columns"
            @click:editar="(id) => handleOpenEditModal(id)"
            @click:delete="(id, name) => openModalDeleteCupom(id, name)"
          />
        </div>
      </div>
      <LottieCozinha v-else />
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
    :id="idAtivo"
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
import LottieCozinha from 'components/Lottie/LottieCozinha.vue'
import { useCupomStore } from 'stores/cupom.store.js'
import { useRestauranteStore } from 'stores/restaurante/restaurante.store'


const { openCupomCreateModal, openCupomEditModal } = useModalStore()
const { position, modalCupomCreateIsOpen, modalCupomEditIsOpen } = storeToRefs(
  useModalStore()
)

const {restaurante} = storeToRefs(useRestauranteStore())

const { getCupons, deleteCupom, getCupom,clearInputsCupom } = useCupomStore()
const { loading, cupons } = storeToRefs(useCupomStore())
const idAtivo = ref(null)

const $q = useQuasar()



provide('openCupomCreateModal', openCupomCreateModal)

const handleClickOpenModal = () => {
  clearInputsCupom()
  openCupomCreateModal()
}

const handleOpenEditModal = async (id) => {
  idAtivo.value = id
  await getCupom(id)
  openCupomEditModal()
}

const columns = [
  {
    name: 'nome',
    required: true,
    label: 'Nome do Cupom',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'cod_cupom',
    required: true,
    label: 'Cód. Cupom',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'porcentagem',
    align: 'left',
    label: 'Desconto e Opções',
    field: 'porcentagem',
    sortable: true,
  },
  {
    name: 'validado_ate',
    align: 'left',
    label: 'Validade',
    field: 'validado_ate',
    sortable: true,
  },
  {
    name: 'acoes',
    align: 'left',
    label: 'Ações',
    field: 'acoes',
  },
]

function openModalDeleteCupom(id, name) {
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Remover Cupom',
      text: `Deseja remover o cupom ${name}?`,
      persistent: true,
    },
  })
    .onOk(async () => {
      await deleteCupom(id)
      await getCupons(restaurante.value?.id)

    })
    .onCancel(async () => {

    })
}

onMounted(async () => {
  loading.value.inicial = true
  await getCupons(restaurante.value?.id)
  loading.value.inicial = false
})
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
