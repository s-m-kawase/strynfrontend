<template>
  <q-dialog v-model="dialog" :position="position">
    <OCard class="modal-content">
      <div class="px-24">
        <HeaderModal title="Estrogonoff de frango com arroz e batata a dorê!" />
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
      <q-form ref="form" class="flex flex-col h-full">
        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="detalhes">
            <div class="detalhes-grid border-b border-neutral-30">
              <div class="col-span-8 sm:col-span-full">
                <CardapioModalDetalhesInputs />
              </div>
              <div class="col-span-4 sm:col-span-full">
                <h3 class="text-title-6 text-neutral-100">Imagem do item</h3>
                <p class="text-paragraph-3 text-neutral-80">
                  Aparece na listagem e no detalhe do prato.
                </p>
                <div
                  class="rounded-md border border-dashed border-primary-pure w-full h-[237px] mt-12 relative"
                >
                  <q-img
                    :src="imageUrl"
                    spinner-color="white"
                    class="w-full h-[237px]"
                  ></q-img>
                  <label
                    class="bg-primary-pure-10 input-image absolute h-40 inline-flex items-center justify-center rounded-md w-max py-10 px-16 cursor-pointer"
                    for="input_file_1 "
                    @click="handleClickInLabel"
                  >
                    <span class="text-paragraph-2 text-primary-pure"
                      >Adicionar foto</span
                    >
                  </label>
                </div>

                <q-input
                  @update:model-value="handleUpload"
                  filled
                  type="file"
                  hint="Native file"
                  ref="inputFile"
                  class="invisible"
                />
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
          <OButton size="lg" secondary>Cancelar</OButton>
          <OButton size="lg" primary>Salvar alterações</OButton>
        </q-card-actions>
      </q-form>
    </OCard>
  </q-dialog>
</template>

<script setup>
import { ref } from 'vue'
import OCard from 'src/components/Card/OCard.vue'
import HeaderModal from 'src/components/Cardapio/HeaderModal.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import CardapioModalDetalhesInputs from 'src/components/Cardapio/Detalhes/ModalCardapioDetalhesInputs.vue'
import OButton from 'src/components/Button/OButton.vue'

defineProps({
  position: String,
})
const tamanhoFome = ref([])
const tab = ref('detalhes')
const image = ref(null)
const imageUrl = ref('')
const inputFile = ref(null)

const handleUpload = (val) => {
  image.value = val[0]
  if (image.value) {
    imageUrl.value = URL.createObjectURL(image.value)
  }
}

const handleClickInLabel = () => {
  inputFile.value.getNativeElement().click()
}
</script>

<style lang="sass">
.q-dialog__inner
  padding: 0 !important

.modal-content
  width: 60vw
  height: 100%
  border-radius: none
  max-height: 100vh !important
  padding-left: 0
  padding-right: 0
  display: flex
  flex-direction: column
  .detalhes-grid
    display: grid
    grid-template-columns: repeat(12,1fr)
    gap: 1rem
    padding: 2rem 1.5rem 1.5rem 1.5rem
    @media (max-width: 599px)
      grid-template-columns: 1fr

  .input-image
    top: 50%
    left: 50%
    transform: translate(-50%, -50%)

    input[type="file"]
      -webkit-appearance: none
</style>
