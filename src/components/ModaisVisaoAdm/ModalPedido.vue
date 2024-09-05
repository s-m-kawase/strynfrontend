<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24 flex flex-col">
        <div class="header-modal">
          <h1 class="text-title-3">Detalhes do pedido</h1>
          <button
            type="button"
            class="cursor-pointer"
            @click="modal.dialogRef.hide()"
          >
            <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
          </button>
        </div>
      </div>
      <div class="flex flex-col h-full">
        <q-scroll-area style="height: 100%">
          <section class="p-24">
            <div class="flex items-center">
              <h3 class="text-title-8 text-neutral-100">
                Pedido nº {{ currentOrder?.id }}
              </h3>
              <o-badge
                size="lg"
                square
                class="!p-8 text-14 ml-12"
                :style="{ 'background-color': `rgba(var(${colorBadge}), 1)` }"
              >
                <template v-slot:content>
                  <p class="text-white">{{ currentOrder?.status_pedido }}</p>
                </template>
              </o-badge>
            </div>

            <div class="mt-12">
              <p class="text-paragraph-5 text-neutral-75">
                {{ data }} | {{ horario }}
              </p>
              <p class="text-paragraph-5 text-neutral-75">
                {{ currentOrder?.itens_read?.length }} pedidos realizados
              </p>
            </div>
          </section>
          <section
            class="forma-pagamento p-24 border-t border-b border-neutral-30"
          >
            <h3 class="text-title-8 text-neutral-100">Forma de pagamento</h3>
            <div class="flex mt-24">
              <q-icon size="1.5rem" name="svguse:/icons.svg#icon-card"></q-icon>
              <div class="flex flex-col ml-12">
                <!-- <p class="text-paragraph-3 text-neutral-75">Pagamento online</p> -->
                <p class="text-paragraph-2 text-neutral-100 mt-4">
                  {{ currentOrder?.pagamentos_read[0]?.pagamento }}
                </p>
              </div>
            </div>
          </section>
          <section class="p-24 border-b border-neutral-30">
            <h3 class="text-title-8 text-neutral-100">Detalhes</h3>
            <div class="tabela mt-24">
              <o-table
                :rows="currentOrder?.itens_read"
                :columns="columns"
                row-key="name"
                secondary
                hide-bottom
              ></o-table>
            </div>
            <ul class="mt-16">
              <li
                class="flex items-center justify-between border-dashed border-b border-neutral-50 py-6"
              >
                <p class="text-paragraph-2 text-neutral-75">Subtotal</p>
                <span class="block text-paragraph-5 text-neutral-75">{{
                  GLOBAL.FMoney(currentOrder?.subtotal)
                }}</span>
              </li>
              <li
                class="flex items-center justify-between border-dashed border-b border-neutral-50 py-6"
              >
                <p class="text-paragraph-5 text-neutral-75">
                  +{{ currentOrder?.total_taxa_servico_no_pedido?.porcentagem }}% -
                  Taxa de atendimento
                </p>
                <span class="block text-paragraph-5 text-neutral-75">{{
                  FMoney(
                    currentOrder?.total_taxa_servico_no_pedido?.taxa_de_servico
                  )
                }}</span>
              </li>
              <li
                class="flex items-center justify-between border-b border-neutral-30 py-6"
              >
                <p class="text-paragraph-2 text-neutral-100">Total</p>
                <span class="block text-paragraph-2 text-neutral-75">{{
                  GLOBAL.FMoney(currentOrder?.total)
                }}</span>
              </li>
            </ul>
          </section>

          <!-- <section class="pt-24 px-24">
            <o-accordion class="overflow-hidden">
              <template v-slot:header>
                <q-item-section>
                  <h3 class="text-title-8 text-neutral-100">
                    Incentivo promocional
                  </h3>
                </q-item-section>
              </template>

              <q-card>
                <q-card-section class="p-0 mt-24">
                  <ul class="mb-16">
                    <li class="flex items-center justify-between py-6">
                      <p class="text-paragraph-2 text-neutral-100">
                        Campanha instagram Juliete
                      </p>
                      <span class="block text-paragraph-2 text-neutral-100"
                        >-R$ 6,00</span
                      >
                    </li>
                    <li class="flex items-center justify-between py-6">
                      <p class="text-paragraph-5 text-neutral-75">
                        Pago pela Stryn
                      </p>
                      <span class="block text-paragraph-5 text-neutral-100"
                        >-R$ 6,00</span
                      >
                    </li>
                  </ul>
                </q-card-section>
              </q-card>
            </o-accordion>
          </section> -->
        </q-scroll-area>
      </div>
      <q-form ref="form" class="flex flex-col flex-nowrap">
        <div class="px-24"></div>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Voltar</OButton
          >
          <OButton size="lg" primary>Cancelar pedido</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store.js'
import { usePedidosStore } from 'src/stores/pedidos/pedidos.store'
import { exportFile, useQuasar } from 'quasar'
import OModal from 'src/components/ModaisVisaoCliente/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import OButton from 'src/components/Button/OButton.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import OTable from 'src/components/Table/OTable.vue'
import OAccordion from 'src/components/Accordion/OAccordion.vue'
import GLOBAL from 'src/utils/GLOBAL'
const { pedidos } = storeToRefs(usePedidosStore())
const {getPedidos} = usePedidosStore()
const modal = ref(null)

const props = defineProps({
  id: [Number, String],
  restaurante: Number
})
const currentOrder = ref()

watch(
  () => props.id,
  async () => {
   // await getPedidos(props.restaurante)
    currentOrder.value = pedidos.value.find((pedido) => pedido.id === props.id)
    console.log(currentOrder.value)
  }
, {deep:true, immediate:true})

const { FMoney } = GLOBAL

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
    name: 'item',
    required: true,
    label: 'Item',
    align: 'left',
    field: 'item',
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'quantidade',
    align: 'right',
    label: 'Qtde',
    field: 'quantidade',
    sortable: true,
  },
  {
    name: 'preco',
    align: 'right',
    label: 'Valor Unit.',
    field: 'valor_unitario_item',
    sortable: true,
    format: (val) => `R$ ${val?.toFixed(2)}`,
  },
  {
    name: 'preco_promocao',
    align: 'right',
    label: 'Preço promoção',
    field: 'preco_promocao',
    sortable: true,
    format: (val) => `R$ ${val?.toFixed(2)}`,
  },
  {
    name: 'total',
    align: 'right',
    label: 'Total',
    field: 'preco_total',
    sortable: true,
    format: (val) => `R$ ${val?.toFixed(2)}`,
  },
]
const dia_semana = computed(() => {
  if (!currentOrder.value) return
  const data = new Date(currentOrder.value.data_criacao)
  const dia_semana = data.toLocaleDateString('pt-BR', { weekday: 'long' })
  return dia_semana
})

const data = computed(() => {
  if (!currentOrder.value) return
  const data = new Date(currentOrder.value.data_criacao)
  const data_formatada = data.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  return data_formatada
})

const horario = computed(() => {
  if (!currentOrder.value) return
  const data = new Date(currentOrder.value.data_criacao)
  const horario = data.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
  return horario
})

const colorBadge = computed(() => {
  if (currentOrder.value?.status_pedido === 'Aguardando Preparo') {
    return '--cor-status-aguardando-preparo'
  } else if (currentOrder.value?.status_pedido === 'Em preparo') {
    return '--cor-status-em-preparo'
  } else if (currentOrder.value?.status_pedido === 'Aguardando Pagamento Mesa') {
    return '--cor-aguardando-pagamento-mesa'
  } else if (
    currentOrder.value?.status_pedido === 'Concluído' ||
    currentOrder.value?.status_pedido === 'Pago'
  ) {
    return '--cor-status-concluido'
  } else if (
    currentOrder.value?.status_pedido === 'Cancelado' ||
    currentOrder.value?.status_pedido === 'Estornado'
  ) {
    return '--cor-status-cancelado'
  } else {
    return '#fff'
  }
})
</script>

<style lang="sass">
.q-expansion-item
 .q-item
  padding: 0
  .q-icon
    color: rgba(var(--primary-pure), 1)
</style>
