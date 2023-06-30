<template>
  <div
    class="financeiro-page-container pt-48"
  >
    <div class="main-container">
      <div class="border border-neutral-30 rounded-md overflow-hidden">
        <the-header-financeiro   />
        <div class="bg-white border-t border-neutral-30 p-24">
          <VisaoGeralFinanceiro />
        </div>
        <div class="bg-white border-t border-neutral-30 pt-28 pb-24 px-24">
          <LancamentosPeriodoFinanceiro />
          <div class="mt-16" v-if="!temRepasse">
            <TabelaFinanceiro />
          </div>
        </div>
      </div>
    </div>
  </div>
  <ModalFinanceiro
    ref="modal"
    :position="position"
    v-model="modalFinancaViewIsOpen"
    
  />
</template>

<script setup>
import { ref, onMounted, watch, provide } from 'vue'
import { storeToRefs } from 'pinia'
import TheHeaderFinanceiro from 'src/components/Financeiro/HeaderFinanceiro/TheHeaderFinanceiro.vue'
import VisaoGeralFinanceiro from 'src/components/Financeiro/VisaoGeralFinanceiro/VisaoGeralFinanceiro.vue'
import LancamentosPeriodoFinanceiro from 'src/components/Financeiro/LancamentosPeriodoFinanceiro/LancamentosPeriodoFinanceiro.vue'
import TabelaFinanceiro from 'src/components/Financeiro/TabelaFinanceiro/TabelaFinanceiro.vue'
import ModalFinanceiro from 'src/components/Financeiro/ModalFinanceiro/ModalFinanceiro.vue'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { useFinanceiroStore } from 'src/stores/financeiro/financeiro.store'

const { openFinancaViewModal } = useModalStore()
const {getMeses, getTabelaFinanceiro, getTotalVendas} = useFinanceiroStore()
const { position, modalFinancaViewIsOpen } = storeToRefs(useModalStore())
const { temRepasse, meses , dadosTabela, mesAtual, totalVendas} = storeToRefs(useFinanceiroStore())



provide('openFinancaViewModal', openFinancaViewModal)
provide('temRepasse', temRepasse)
provide('meses', meses)
provide('dadosTabela', dadosTabela)
provide('mesAtual', mesAtual)
provide('totalVendas', totalVendas)

watch(
 () => mesAtual.value,
 (v) => {
  if(v.id === 0) {
    dadosTabela.value = []
    totalVendas.value = 0 
    return
  }
  getTabelaFinanceiro(v.periodo)
  getTotalVendas(v.periodo)

 }

)


onMounted(async () => {
  await getMeses()

})
</script>

<style lang="sass" scoped>

body
  --top-size-financeiro: calc(var(--header-base-height) + 3rem)
  --bottom-size: 3rem

.financeiro-page-container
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
