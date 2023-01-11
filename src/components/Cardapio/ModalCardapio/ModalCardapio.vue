<template>
  <o-modal ref="modal" @hide="null">
    <o-card class="modal-content q-dialog-plugin">
      <div class="px-24">
        <div class="header-modal">
          <h1 class="text-title-3">
            Estrogonoff de frango com arroz e batata a dorê!
          </h1>
          <button
            type="button"
            class="cursor-pointer"
            @click="modal.dialogRef.hide()"
          >
            <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
          </button>
        </div>
        <div class="border-b border-neutral-30 mt-16">
          <q-tabs
            v-model="tab"
            class="text-neutral-100 dark:text-white/90 h-40 text-paragraph-1 w-max"
            dense
            active-color="primary-pure"
          >
            <q-tab name="detalhes" label="Detalhes"></q-tab>
            <q-tab name="complementos" label="Complementos"></q-tab>
          </q-tabs>
        </div>
      </div>
      <q-form ref="form" class="flex flex-col h-full flex-nowrap">
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="detalhes">
            <div class="detalhes-grid border-b border-neutral-30">
              <div class="col-span-8 sm:col-span-full">
                <CardapioModalDetalhesInputs />
              </div>
              <div class="col-span-4 sm:col-span-full">
                <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
                <p class="text-paragraph-3 text-neutral-80 !font-light">
                  Aparece na listagem e no detalhe do prato.
                </p>
                <base-card-dashed class="w-full h-[237px] mt-12">
                  <o-foto-upload />
                </base-card-dashed>
              </div>
            </div>
            <div class="p-24">
              <h3 class="text-title-4 text-neutral-100 !font-light">
                Pra qual tamanho de fome é esse item
              </h3>
              <p class="text-paragraph-2 text-neutral-75 !font-light">
                Dê mais detalhes para que o cliente possa planejar a refeição
              </p>
              <div class="flex items-center mt-24 gap-24">
                <o-radio
                  size="md"
                  val="Não se aplica"
                  v-model="tamanhoFome"
                  label="Não se aplica"
                ></o-radio>
                <o-radio
                  size="md"
                  val="1 pessoa"
                  v-model="tamanhoFome"
                  label="1 pessoa"
                ></o-radio>
                <o-radio
                  size="md"
                  val="2 pessoas"
                  v-model="tamanhoFome"
                  label="2 pessoas"
                ></o-radio>
                <o-radio
                  size="md"
                  val="3 pessoa"
                  v-model="tamanhoFome"
                  label="3 pessoa"
                ></o-radio>
                <o-radio
                  size="md"
                  val="4 pessoas"
                  v-model="tamanhoFome"
                  label="4 pessoas"
                ></o-radio>
              </div>
            </div>
          </q-tab-panel>

          <q-tab-panel name="complementos">
            <div>Complementos</div>
          </q-tab-panel>
        </q-tab-panels>
        <q-card-actions class="mt-auto px-24 justify-end">
          <OButton size="lg" secondary @click="modal.dialogRef.hide()"
            >Cancelar</OButton
          >
          <OButton size="lg" primary>Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </o-card>
  </o-modal>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import OModal from 'src/components/Modal/OModal.vue'
import OCard from 'src/components/Card/BaseCard.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import CardapioModalDetalhesInputs from 'src/components/Cardapio/ModalCardapio/ModalCardapioInputs.vue'
import OButton from 'src/components/Button/OButton.vue'
import BaseCardDashed from 'src/components/DashedCard/BaseCardDashed.vue'
import OFotoUpload from 'src/components/FotoUpload/OFotoUpload.vue'

const tamanhoFome = ref([])
const tab = ref('detalhes')

const modal = ref(null)

defineProps({
  position: String,
})
</script>

<style lang="sass">
.q-dialog__inner
  padding: 0 !important

.modal-content
  max-width: 850px
  width: 55vw
  height: 100%
  border-radius: none
  max-height: 100vh !important
  padding-left: 0
  padding-right: 0
  display: flex
  flex-direction: column
  flex-wrap: nowrap
  .detalhes-grid
    display: grid
    grid-template-columns: repeat(12,1fr)
    gap: 1rem
    padding: 2rem 1.5rem 1.5rem 1.5rem
    @media (max-width: 599px)
      grid-template-columns: 1fr
</style>
