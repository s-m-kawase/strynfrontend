<template>
  <HeaderMobile 
    title="Sacola" 
    :showButton="true" 
    @click:add="handleClick"
    @click="$NotifySucess('Item removido com sucesso!')"
  />
  <q-list class="bg-white border-b border-b-neutral-30 mt-[76px] rounded-md mx-20 overflow-hidden">
    <q-item clickable v-ripple href="#" class="item-sacola border border-neutral-30">
      <div>
        <p class="text-neutral-75 text-paragraph-4">Tempo estimado</p>
        <p class="text-neutral-80 text-paragraph-3">15 a 20 minutos</p>
      </div>

      <q-icon size="1.5rem" name="svguse:/icons.svg#icon-clock"></q-icon>
    </q-item>
  </q-list>
</template>

<script setup>
import { ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HomeVisaoCliente/HeaderMobile/HeaderMobile.vue'

function handleClick(id) {
  console.log(id)
}
</script>

<style lang="sass" scoped>
.item-sacola
  border-radius: 6px 
  display: flex
  justify-content: space-between
  align-items: center

</style>
