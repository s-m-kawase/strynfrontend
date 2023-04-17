<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full h-screen"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Bebidas" @click:close="close()" />
      <!-- <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view> -->
      <section>
        <q-list bordered class="px-20 pb-20 pt-[84px] mt-12 bg-white ">
          <p class="text-neutral-100 text-title-6 mb-6">
            Refrigerantes
          </p>
  
          <div
            class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
          >
            <ProductItemLandscape
              v-for="n in 10"
              :key="n"
              :id="n"
              title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
              :price="2300.9"
              :discount="3000.0"
              amount="1L"
              :image="coca"
              :class="slide"
              notification="Teste"
              @click:add="handleClick"
              @click="$NotifySucess('Item adicionado com sucesso!')"
            />
          </div>
        </q-list>
        <q-list bordered class="p-20 mt-12 bg-white ">
          <p class="text-neutral-100 text-title-6 mb-6">
            Refrigerantes
          </p>
  
          <div
            class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
          >
            <ProductItemLandscape
              v-for="n in 10"
              :key="n"
              :id="n"
              title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
              :price="2300.9"
              :discount="3000.0"
              amount="1L"
              :image="coca"
              :class="slide"
              notification="Teste"
              @click:add="handleClick"
              @click="$NotifySucess('Item adicionado com sucesso!')"
            />
          </div>
        </q-list>
        <q-list bordered class="p-20 mt-12 bg-white ">
          <p class="text-neutral-100 text-title-6 mb-6">
            Refrigerantes
          </p>
  
          <div
            class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
          >
            <ProductItemLandscape
              v-for="n in 10"
              :key="n"
              :id="n"
              title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
              :price="2300.9"
              :discount="3000.0"
              amount="1L"
              :image="coca"
              :class="slide"
              notification="Teste"
              @click:add="handleClick"
              @click="$NotifySucess('Item adicionado com sucesso!')"
            />
          </div>
        </q-list>

      </section>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import ProductItemLandscape from 'src/components/Product/ProductItemLandscape.vue';
  
import coca from 'src/assets/img/coca.png'
  import strogonoff from 'src/assets/img/strogonofff.png'

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const { sacola } = inject('sacola')
</script>
