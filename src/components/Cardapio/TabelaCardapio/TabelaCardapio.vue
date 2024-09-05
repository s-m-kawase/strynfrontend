<template>
  <o-table
    :rows="produtos_categoria.produtos"
    v-if="produtos_categoria.produtos"
    :columns="columns"
    row-key="name"
    primary
    v-model:pagination="pagination"
    hide-bottom
  >
    <template v-slot:body="props">
      <q-tr :props="props">
        <q-td key="item" :props="props">
          <div class="flex flex-nowrap gap-8 items-center">
            <div class="img-prato flex-shrink-0 w-[5.25rem] !rounded-md">
              <q-img
                :src="props.row.foto ? props.row.foto : imgPlaceholder"
                spinner-color="primary"
                style="height: 64px; max-width: 84px"
              >
                <template v-slot:loading>
                  <div class="text-subtitle1 text-white">Loading...</div>
                </template>
              </q-img>
            </div>
            <div class="text">
              <h3 class="text-paragraph-2">
                {{ props.row.nome }}
              </h3>
              <p class="text-paragraph-3 text-neutral-75 mt-4 two-lines white">
                {{ props.row.descricao }}
              </p>
            </div>
          </div>
        </q-td>

        <q-td key="preco" :props="props">
          <div class="flex items-center flex-nowrap">
            <p
              class="line-through mr-16"
              v-if="produtos_categoria.categoria.em_promocao"
            >
              R$ {{ props.row.preco }}
            </p>
            <o-input
              reverse-fill-mask
              mask="###.###.###.###.###,##"
              prefix="R$"
              class="w-full bg-white !min-w-[150px]"
              size="lg"
              type="text"
              name="preco"
              v-model="props.row.preco"
            >
            </o-input>
            <o-button
              size="sm"
              secondary
              @click="openModal(props.row.id, props.row.preco)"
              class="shadow-sm !p-0 !max-w-[40px] !min-w-[40px] ml-8 h-32 !text-24"
            >
              <q-icon
                class="-mt-3"
                size="24px"
                name="svguse:/icons.svg#icon_save"
              ></q-icon>
            </o-button>
          </div>
        </q-td>
        <q-td key="status_venda" :props="props" :auto-width="true">
          <o-button-table
            size="sm"
            toggle-color="primary"
            toggle-text-color="white"
            text-color="neutral-60"
            v-model="props.row.status_venda"
            @update:model-value="
              setStatusVenda(props.row.id, props.row.status_venda)
            "
          >
          </o-button-table>
        </q-td>
        <q-td key="acoes" :props="props">
          <o-button
            size="sm"
            secondary
            icon="sym_r_search"
            class="shadow-sm !p-0 w-32 h-32 !text-24 mr-8"
            @click="openProdutoEditModal(props.row.id)"
          >
            <q-tooltip
              class="bg-primary-pure-10 text-primary-pure"
              anchor="top middle"
              self="bottom middle"
              :offset="[10, 10]"
            >
              Visualizar Produto
            </q-tooltip>
          </o-button>

          <o-button
            size="sm"
            secondary
            icon="sym_r_add"
            class="shadow-sm !p-0 w-32 h-32 !text-24 mr-8"
            @click="openGrupoModalComplemento(props.row.id)"
          >
            <q-tooltip
              anchor="top middle"
              self="bottom middle"
              :offset="[10, 10]"
              class="bg-primary-pure-10 text-primary-pure"
            >
              Complementos
            </q-tooltip>
          </o-button>
          <o-button
            size="sm"
            secondary
            icon="sym_r_delete"
            class="shadow-sm !p-0 w-32 h-32 !text-24 "
            @click="$emit('click:deletar', props.row.id, props.row.nome)"
          >
            <q-tooltip
              class="bg-primary-pure-10 text-primary-pure"
              anchor="top middle"
              self="bottom middle"
              :offset="[10, 10]"
            >
              Excluir Produto
            </q-tooltip>
          </o-button>
        </q-td>
      </q-tr>
    </template>
  </o-table>
  <!-- <template v-slot:bottom> -->

  <div
    class="w-full flex justify-end mt-8"
    v-if="produtos_categoria.length && produtos_categoria.length > 3"
  >
    <o-pagination
      v-model="pagination.page"
      :max="pagesNumber"
      :max-pages="4"
      direction-links
      gutter="6px"
    />
  </div>
</template>

<script setup>
import { ref, inject, computed, onMounted } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import oButton from 'src/components/Button/OButton.vue'
import OTable from 'src/components/Table/OTable.vue'
import OInput from 'src/components/Input/OInput.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OPagination from 'src/components/OPagination/OPagination.vue'
import ModalConfirm from 'src/components/ModaisVisaoCliente/ModalConfirm.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
const { changeStatusProduto, changePrecoPromocional, isLoading } =
  useCardapioStore()
const openProdutoEditModal = inject('openProdutoEditModal')
const openGrupoModalComplemento = inject('openGrupoModalComplemento')

const $q = useQuasar()

const pagination = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 40,
  // rowsNumber: xx if getting data from a server
})

const props = defineProps({
  produtos_categoria: {
    type: Object,
  },
  categoria_com_produtos_filter: {
    type: Array,
  },
})

const emits = defineEmits(['click:deletar'])

const openModal = (id, preco) => {
  $q.dialog({
    component: ModalConfirm,
    componentProps: {
      title: 'Confirmar',
      text: 'Deseja alterar o preço do produto?',
      persistent: true,
    },
  })
    .onOk(async () => {
      changePrecoPromocional(id, preco)
    })
    .onCancel(async () => {})
}

const pagesNumber = computed(() =>
  Math.ceil(props.categoria_com_produtos_filter / pagination.value.rowsPerPage)
)

const columns = [
  {
    style: ['width: 50%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'item',
    required: true,
    label: 'Item',
    align: 'left',
    field: (row) => row.name,
    format: (val) => `${val}`,
    sortable: true,
  },

  {
    style: ['width: 25%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'preco',
    label: 'Preço',
    field: 'preco',
    align: 'left',
    sortable: true,
  },
  {
    style: ['width: 25%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'status_venda',
    label: 'Status de venda',
    field: 'status_venda',
    align: 'left',
  },
  {
    style: ['width: 10%', 'paddingTop: 8px', 'paddingBottom: 8px'],
    name: 'acoes',
    label: 'Ações',
    field: 'acoes',
    align: 'center',
  },
]

const setStatusVenda = (id, valor) => {
  changeStatusProduto(id, valor)
}
</script>

<style lang="sass">
tr:nth-child(odd)
  background-color: rgba(var(--neutral-10), 1)



.img-prato
  position: relative
  transition: .3s ease
  &::after
    content: ""
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))
    position: absolute
    top: 0
    left: 0
    right: 0
    bottom: 0
    width: 100%
    height: 100%
    border-radius: 6px


.q-img__image
  border-radius: 6px

.q-table__bottom--nodata
  max-height: 4rem
</style>
