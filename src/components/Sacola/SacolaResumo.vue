<template>
  <q-list class="bg-white border-b border-b-neutral-30 mt-64">
    <template v-if="sacola.sacola">
      <ItemLista
        v-for="item in sacola.sacola"
        :key="item.id"
        :id="item.id"
        :title="item?.price_data.product_data.name"
        :price="item?.price_data.unit_amount"
        :image="item?.price_data.product_data.image"
      />

    </template>
    <q-item clickable v-ripple to="/cliente/visao-geral" class="addItems">
      <q-item-section>
        <p class="text-primary-pure text-paragraph-3 !font-normal">
          Adicionar mais itens
        </p>
      </q-item-section>
    </q-item>
  </q-list>


  <q-footer
    bordered
    class="bg-white text-primary px-20 pt-12 pb-32 lg:max-w-[350px] lg:mx-auto"
  >
    <q-item  class="flex flex-col !p-0">
      <q-item-section
        class="flex flex-row justify-between items-center text-neutral-100 mt-4"
      >
        <p>Total</p>
        <p><span class="text-neutral-75 text-paragraph-4">R$</span> {{ FMoney(valor_final)}}</p>
      </q-item-section>
      <OButton size="lg" primary type="submit" class="w-full mt-12 text"   @click="$emit('openModalPagamento')">
        <span
          class="text-paragraph-3 !font-normal"
        >
          Ir para Pagamento
        </span>
      </OButton>
    </q-item>
  </q-footer>
</template>

<script setup>
import { ref,inject,computed, onMounted,watch } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import coca from 'src/assets/img/coca.png'
import strogonoff from 'src/assets/img/strogonofff.png'
import ProductItemLandscape from 'src/components/Product/ProductItemLandscape.vue'
import ItemLista from 'src/components/VisaoCliente/ItemLista.vue'
import { storeToRefs } from 'pinia'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import GLOBAL from 'utils/GLOBAL'


const { retrieveFromLocalStorage } = useSacolaStore();
const {valor_final} = storeToRefs(useSacolaStore());

const sacola = inject('sacola')

const { FMoney } = GLOBAL
function handleClick(id) {

}


// onMounted(() => {
//   retrieveFromLocalStorage();
  
// })

const slide = 'snap-start'
</script>

<style lang="sass">
.item-container
  display: flex
  align-items: flex-start
  margin-top: 1rem
  margin-inline: .375rem

.item-header
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: flex-start

.addItems
  padding: 1.5rem
  text-align: center
</style>
