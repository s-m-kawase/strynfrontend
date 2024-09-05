<template>
  <div class="px-24 currentGroup">
    <div class="flex flex-col gap-16">
      <p class="text-neutral-100">
        Grupos de complementos que compõem esse item
      </p>
      <o-accordion
        v-for="gp in currentGroups"
        :key="gp.id"
        class="bg-neutral-10 border border-neutral-100/10 rounded-[3px] dark:border-white/10 overflow-hidden"
      >
        <template v-slot:header>
          <div class="w-full p-8">
            <div class="flex w-full items-center justify-between">
              <div>
                <h1 class="flex items-center w-full text-neutral-100 text-14">
                  {{ gp.nome }}
                </h1>
                <p class="text-12 text-neutral-75">
                  {{ gp.complemento_read?.length }} Opção
                </p>
              </div>

              <div class="flex gap-8 items-center">
                <OButton class="bg-neutral-30 text-neutral-100">
                  {{ gp.obrigatoriedade ? 'Obrigatório' : 'Opcional' }}
                </OButton>

                <q-icon
                  @click="handleOpenComplementoEditar(gp.id)"
                  size="30px"
                  name="svguse:/icons.svg#icon-edit"
                ></q-icon>
              </div>
            </div>
          </div>
        </template>

        <q-card>
          <div
            v-for="complemento in gp.complemento_read"
            :key="complemento.id"
            class="p-8 border border-transparent border-b-neutral-30"
          >
            <div class="flex justify-between items-center w-full">
              <div class="flex items-center gap-12">
         
                <img
                  class="w-[84px] h-[64px] rounded-md"
                  :src="
                    complemento.foto
                      ? complemento.foto
                      : 'https://toppng.com/uploads/preview/clipart-free-seaweed-clipart-draw-food-placeholder-11562968708qhzooxrjly.png'
                  "
                  alt=""
                />
                <p class="text-neutral-100 text-14">{{ complemento.nome }}</p>
              </div>
              <p class="text-neutral-100 text-14 font-light">
                R$ {{ complemento.preco }}
              </p>
            </div>
          </div>
        </q-card>
      </o-accordion>
    </div>
  </div>
</template>

<script setup>
import OAccordion from 'src/components/Accordion/OAccordion.vue'
import OButton from 'src/components/Button/OButton.vue'
import { ref, inject, watch, onMounted } from 'vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
import { useModalStore } from 'src/stores/modal/useModal.store'
import { storeToRefs } from 'pinia'
const { inputGrupoComplemento, complementos } = storeToRefs(useCardapioStore())
const { openComplementoCreateModal } = useModalStore()

const random = ref([0, 1, 2])
const props = defineProps(['grupos'])
console.log('props', props.grupos)
const currentGroups = ref(props.grupos)

const updateCurrentGroup = () => {
  currentGroups.value = props.grupos.map((grupo) => {
    return {
      ...grupo,
      complemento_read: grupo.complemento_read.map((complemento) => {
        return {
          ...complemento,
          foto: process.env.DEV
            ? `http://localhost:8000${complemento.foto}`
            : complemento.foto,
        }
      }),
    }
  })
}

watch(
  () => props.grupos,
  () => {
    updateCurrentGroup()
  },
  {
    deep: true,
  }
)

onMounted(() => {
  updateCurrentGroup()
})

const handleOpenComplementoEditar = (id) => {
  inputGrupoComplemento.value = props.grupos.find((gp) => gp.id === id)
  console.log(
    'LEITURA',
    props.grupos.find((gp) => gp.id === id).complemento_read
  )
  complementos.value = props.grupos
    .find((gp) => gp.id === id)
    .complemento_read.map((complemento) => ({ ...complemento, saveBD: true }))

  openComplementoCreateModal()
}
</script>

<style lang="sass">
.currentGroup
    .q-expansion-item__container
        .q-item
            border-bottom: 1px solid rgb(233, 235, 239)
</style>
