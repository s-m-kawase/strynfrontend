<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="true"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))] modal-mobile"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout
      view="hHh lpr lFf"
      class="w-full"
      style="background-color: #f8f9fa"
    >
      <HeaderMobile title="Termos de uso" @click:close="close()" />
      <q-page-container class="px-20 mt-20">
        <q-card class="border border-neutral-30 bg-white !rounded-md" flat>
          <o-accordion
            class="border border-neutral-100/10 rounded-[3px] dark:border-white/10 overflow-hidden px-12"
          >
            <template v-slot:header>
              <q-item-section class="text-title-6"> 1. Como funciona nosso serviço? </q-item-section>
            </template>

            <q-card class="!px-0">
              <q-card-section class="!px-0 !py-12 text-paragraph-6 text-neutral-80">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Quidem, eius reprehenderit eos corrupti commodi magni quaerat ex
                numquam, dolorum officiis modi facere maiores architecto
                suscipit iste eveniet doloribus ullam aliquid.
              </q-card-section>
            </q-card>
          </o-accordion>
          <o-accordion
            class="border border-neutral-100/10 rounded-[3px] dark:border-white/10 overflow-hidden px-12"
          >
            <template v-slot:header>
              <q-item-section class="text-title-6"> 2. Quem pode usar o cardápio? </q-item-section>
            </template>

            <q-card class="!px-0">
              <q-card-section class="!px-0 !py-12 text-paragraph-6 text-neutral-80">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Quidem, eius reprehenderit eos corrupti commodi magni quaerat ex
                numquam, dolorum officiis modi facere maiores architecto
                suscipit iste eveniet doloribus ullam aliquid.
              </q-card-section>
            </q-card>
          </o-accordion>
          <o-accordion
            class="border border-neutral-100/10 rounded-[3px] dark:border-white/10 overflow-hidden px-12"
          >
            <template v-slot:header>
              <q-item-section class="text-title-6"> 3. Informações em geral </q-item-section>
            </template>

            <q-card class="!px-0">
              <q-card-section class="!px-0 !py-12 text-paragraph-6 text-neutral-80">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Quidem, eius reprehenderit eos corrupti commodi magni quaerat ex
                numquam, dolorum officiis modi facere maiores architecto
                suscipit iste eveniet doloribus ullam aliquid.
              </q-card-section>
            </q-card>
          </o-accordion>
 
        </q-card>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import OAccordion from 'components/Accordion/OAccordion.vue'

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const slide = 'snap-start'


const sacola = inject('sacola')

const handleClickModalSacola = () => {
  sacola.open()
}

</script>
