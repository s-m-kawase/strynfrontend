<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    :seamless="false"
    :maximized="true"
    class="!h-[calc(100vh_-_var(--q-footer-height))]"
    :model-value="state.open"
    @update:model-value="close()"
  >
    <q-layout view="hHh lpr lFf" class="w-full" style="background-color: #fff">
      <HeaderMobile title="E-mail" @click:close="close()" />
      <q-page-container class="px-20 flex flex-col h-full">
        <o-input
          class="w-full mt-20"
          label="E-mail"
          size="lg"
          v-model="email"
          type="email"
          required
          name="email"
          :lazy-rules="true"
          :rules="[
            (val, rules) => rules.email(val) || 'Preencha um email valido',
            (val) =>
              val.length >= 25 || 'Por favor digite mais de 25 caracteres',
          ]"
        >
        </o-input>
        <OButton
          class="w-full mt-auto mb-20"
          secondary
          size="lg"
          :loading="loading"
          :disabled="loading"
        >
          Atualizar
        </OButton>
      </q-page-container>
      <FooterMobile @openModalSacola="handleClickModalSacola" />
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { inject, ref } from 'vue'
import HeaderMobile from 'src/components/VisaoCliente/HeaderMobile.vue'
import FooterMobile from 'src/components/VisaoCliente/FooterMobile.vue'
import ItemMenuPerfil from 'components/PerfilCliente/ItemMenuPerfil.vue'
import OInput from 'components/Input/OInput.vue'
import OButton from 'components/Button/OButton.vue'

const sacola = inject('sacola')

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

const email = ref('')
const loading = ref(false)

const slide = 'snap-start'

const handleClickModalSacola = () => {
  sacola.open()
}
</script>
