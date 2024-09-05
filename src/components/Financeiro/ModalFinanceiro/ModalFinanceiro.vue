<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">

      <div class="px-24">
        <div class="header-modal">
          <div class="flex flex-col">
            <h1 class="text-title-3">Detalhes do período</h1>
            <p class="text-paragraph-5 text-neutral-75">
              Vendas de {{dadosTabelaPorDia[0]?.periodo }}
            </p>
          </div>

          <button
            type="button"
            class="cursor-pointer"
            @click="modal.dialogRef.hide()"
          >
            <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
          </button>
        </div>
      </div>
      <section class="pt-32 px-24">
        <o-table :rows="dadosTabelaPorDia" :columns="columns" row-key="name" primary>
          <template v-slot:body="props">
            <q-tr :props="props">
              <q-td key="pedido" :props="props">
                <div class="flex flex-col">
                  <p
                    class="text-paragraph-2 leading-[-0.02em] text-neutral-100 mr-64"
                  >
                    {{ props.row.id }}
                  </p>
                  <!-- <p
                    class="text-paragraph-3 leading-[-0.02em] !font-light text-neutral-75 mr-64"
                  >
                    {{ props.row.pedido.horario }}
                  </p> -->
                </div>
              </q-td>
              <q-td key="valor_itens" :props="props">
                <p class="mr-64">R$ {{ props.row.valor_dos_itens }}</p>
              </q-td>
              <q-td key="taxa_servico" :props="props">
                <p v-if="props.row.taxa_servico" class="mr-64">R$ {{ props.row.taxa_servico }}</p>
                <p v-else class="mr-64">R$ 0.00</p>
              </q-td>
              <q-td key="incentivo" :props="props">
                <p class="mr-64">R$ {{ props.row.incentivo }}</p>
              </q-td>
              <q-td key="total" :props="props">
                <p>R$ {{ props.row.total }}</p>
              </q-td>
            </q-tr>
          </template>
        </o-table>
      </section>

      <q-form ref="form" class="flex flex-col h-full flex-nowrap">
        <div class="px-24"></div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" primary @click="modal.dialogRef.hide()">Salvar</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, inject } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { exportFile, useQuasar } from 'quasar'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OTable from 'src/components/Table/OTable.vue'
import OAccordion from 'src/components/Accordion/OAccordion.vue'
import { useFinanceiroStore } from 'stores/financeiro/financeiro.store'

const modal = ref(null)


const $q = useQuasar()
const visibleColumns = ref([
  'item',
  'qtde',
  'valor_unitario',
  'incentivo',
  'subtotal',
])
const filter = ref('')
const columns = [
  {
    name: 'pedido',
    required: true,
    label: 'Pedido',
    align: 'left',
    field: (row) => row.item,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'valor_itens',
    align: 'left',
    label: 'Valor dos itens',
    field: 'valor_itens',
    sortable: true,
  },
  {
    name: 'taxa_servico',
    align: 'left',
    label: 'Taxa de serviço',
    field: 'taxa_servico',
    sortable: true,
    format: (val) => `R$ ${val.toFixed(2)}`,
  },
  {
    name: 'incentivo',
    align: 'left',
    label: 'Incentivo',
    field: 'incentivo',
    sortable: true,
    format: (val) => `R$ ${val.toFixed(2)}`,
  },
  {
    name: 'total',
    align: 'left',
    label: 'Total',
    field: 'total',
    sortable: true,
    format: (val) => `R$ ${val.toFixed(2)}`,
  },
]

const rows = [
  {
    pedido: {
      numero: 3445,
      data: '01/10/2022',
    },
    valor_itens: 801,
    taxa_servico: 151,
    incentivo: 88,
    total: 1002,
  },
  {
    pedido: {
      numero: 3445,
      data: '01/10/2022',
    },
    valor_itens: 801,
    taxa_servico: 151,
    incentivo: 88,
    total: 1002,
  },
]

const { dadosTabelaPorDia } = storeToRefs(useFinanceiroStore()) 
</script>

<style lang="sass">
thead tr
  background-color: rgba(var(--neutral-10),1) !important
.q-expansion-item
 .q-item
  padding: 0
  .q-icon
    color: rgba(var(--primary-pure), 1)
</style>
