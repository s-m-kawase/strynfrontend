<template>
  <q-footer bordered class="bg-white text-primary lg:max-w-[350px] lg:mx-auto " ref="footer">
    <q-list bordered separator v-if="!sacolaShow">
      <q-item-section
        class="py-16 flex justify-center bg-primary-pure"
        @click="$emit('openModalSacola')"
      >
        <p class="text-white text-paragraph-3 !font-normal text-center">
          Ver sacola
        </p>
      </q-item-section>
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
        to="/cliente/visao-geral"
      />
      <ItemMenu
        title="Buscar"
        name="buscar"
        icon="svguse:/icons.svg#icon-search"
        to="/cliente/busca"
      />
      <ItemMenu
        title="Pedidos"
        name="pedidos"
        icon="svguse:/icons.svg#icon-order"
        to="/cliente/pedidos"
      />
      <ItemMenu
        title="Perfil"
        name="perfil"
        icon="svguse:/icons.svg#icon-user"
        to="/cliente/perfil"
      />
    </q-tabs>
  </q-footer>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUpdated } from 'vue'
import { setCssVar } from 'quasar'
import ItemMenu from 'src/components/VisaoCliente/ItemMenu.vue'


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

<style lang="sass"></style>
