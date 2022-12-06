<template>
  <q-dialog v-model="dialog" :position="position">
    <OCard class="w-[60vw] h-full rounded-none !max-h-screen px-0">
      <div class="px-24">
        <HeaderModal title="Estrogonoff de frango com arroz e batata a dorê!" />
        <CardapioModalTabs />
      </div>
      <q-form ref="form">
        <div
          class="grid grid-cols-12 gap-16 pt-32 pb-24 px-24 border-b border-neutral-30"
        >
          <div class="col-span-8">
            <o-select
              v-model="model"
              :options="options"
              size="lg"
              behavior="menu"
              label="Categoria*"
              :clearable="true"
              class="bg-transparent"
              ref="select"
            ></o-select>
            <o-input
              class="w-full mt-32"
              label="Nome do prato*"
              size="lg"
              v-model="inputNomedoPrato"
              placeholder="Novo item ao cardápio"
              type="text"
              required
              name="nome_prato"
            >
            </o-input>
            <o-input
              class="w-full mt-32"
              label="Descrição"
              size="lg"
              v-model="inputDescricaoPrato"
              type="textarea"
              name="descricao_prato"
              placeholder="Descreva seu item"
            ></o-input>
            <o-input
              class="w-full mt-32"
              label="Preço*"
              size="lg"
              v-model="inputPrecodoPrato"
              placeholder="R$"
              type="text"
              required
              name="preco_prato"
            >
            </o-input>
            <o-input
              class="w-full mt-32"
              label="Código "
              size="lg"
              v-model="inputPrecodoPrato"
              placeholder="Digite o código do item"
              type="text"
              required
              name="codigo_prato"
            >
            </o-input>
          </div>
          <div class="col-span-4">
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
              size="sm"
              val="Não se aplica"
              v-model="value"
              label="Não se aplica"
            ></o-radio>
            <o-radio
              size="sm"
              val="1 pessoa"
              v-model="value"
              label="1 pessoa"
            ></o-radio>
            <o-radio
              size="sm"
              val="2 pessoas"
              v-model="value"
              label="2 pessoas"
            ></o-radio>
            <o-radio
              size="sm"
              val="3 pessoa"
              v-model="value"
              label="3 pessoa"
            ></o-radio>
            <o-radio
              size="sm"
              val="4 pessoas"
              v-model="value"
              label="4 pessoas"
            ></o-radio>
          </div>
        </div>
      </q-form>
      <q-card-section class="row items-center no-wrap"> </q-card-section>
    </OCard>
  </q-dialog>
</template>

<script setup>
import { ref } from 'vue'
import OCard from 'src/components/Card/OCard.vue'
import HeaderModal from './HeaderModal.vue'
import CardapioModalTabs from './CardapioModalTabs.vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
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

.input-image
  top: 50%
  left: 50%
  transform: translate(-50%, -50%)

  input[type="file"]
    -webkit-appearance: none
</style>
