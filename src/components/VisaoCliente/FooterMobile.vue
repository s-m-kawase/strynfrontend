<template>
  <q-footer
    bordered
    class="bg-white text-primary lg:max-w-[350px] lg:mx-auto"
    ref="footer"
  >
    <q-list bordered separator v-if="sacola?.itens_read?.length">
      <q-item
        clickable
        v-ripple
        class="bg-primary-pure py-12"
        @click="$emit('openModalSacola', sacola.id)"
      >
        <q-item-section class="qtd_itens mr-16" side>
          <div class="circle">
            <p class="text-caps-4">{{ sacola.itens_read.length }}</p>
          </div>

          <q-icon size="1.5rem" name="svguse:/icons.svg#icon-shopping"></q-icon>
        </q-item-section>
        <q-item-section class="flex justify-center">
          <p class="text-white text-paragraph-3 !font-normal text-center">
            Ver sacola
          </p>
        </q-item-section>
        <q-item-section class="!text-white" side>
          <p class="valor_final text-paragraph-8">
            <span class="text-paragraph-4">R$ </span
            >{{ FMoney(sacola.subtotal) }}
          </p>
        </q-item-section>
      </q-item>
    </q-list>
    <q-tabs
      no-caps
      active-color="primary-pure"
      indicator-color="transparent"
      v-model="menuTab"
      narrow-indicator
      dense
    >
      <ItemMenu
        title="Início"
        name="inicio"
        icon="svguse:/icons.svg#icon-home"
        :to="{name: 'cardapio-cliente',  params: $route.params }"
      />
      <ItemMenu
        title="Pedidos"
        name="pedidos"
        icon="svguse:/icons.svg#icon-order"
        :to="{name: 'pedidos-cliente', params: $route.params }"
      />

      <!-- <ItemMenu
        title="Buscar"
        name="buscar"
        icon="svguse:/icons.svg#icon-search"
        to="/cliente/busca"
      /> -->

      <ItemMenu
        title="Perfil"
        name="perfil"
        icon="svguse:/icons.svg#icon-user"
        :to="{name: 'pefil-cliente', params: $route.params }"
      /> 
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUpdated } from 'vue'
import { setCssVar } from 'quasar'
import ItemMenu from 'src/components/VisaoCliente/ItemMenu.vue'
import { usePedidosClientesStore } from 'stores/pedidosCliente/pedidosCliente.store'
import { useSacolaStore } from 'stores/sacola/sacola.store'
import { storeToRefs } from 'pinia'
import GLOBAL from 'utils/GLOBAL'
import { useHomeClienteStore } from 'stores/homeCliente/homeCliente.store'

const {idRestaurante, idCardapio} = storeToRefs(useHomeClienteStore())

const { FMoney } = GLOBAL

const { pedidoAtual } = storeToRefs(usePedidosClientesStore())
const { sacola } = storeToRefs(useSacolaStore())

const footer = ref(null)
const menuTab = ref('inicio')

const props = defineProps({
  sacolaShow: {
    default: false,
    type: Boolean,
  },
})

const footerHeight = () =>
  footer.value.$el.getBoundingClientRect().height + 'px'

onMounted(() => {
  setCssVar('footer-height', footerHeight(), document.body)
})

onUpdated(() => {
  setCssVar('footer-height', footerHeight(), document.body)

})
</script>

<style lang="sass" scoped>

.qtd_itens
  position: relative
  padding-right: 0 !important
  .circle
    z-index: 2
    background: rgba(var(--white), 1)
    width: 14px
    height: 14px
    border-radius: 50%
    position: absolute
    right: 0
    top: 0
    display: grid
    place-items: center
    p
      color: rgba(var(--primary-pure), 1)



.valor_final
  color: rgba(var(--white), 1)
  span
    color: rgba(var(--white), .8)
</style>
