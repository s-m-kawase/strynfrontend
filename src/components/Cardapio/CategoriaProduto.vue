<template>
  <section
    class="bg-neutral-10"
    v-if="categoriaProduto.categoria.categoria_read.id && categoriaProduto.produtos"
  >
    <o-accordion
      class="rounded-[3px] overflow-hidden p-24 border-b border-neutral-30"
      expand-icon-toggle
      default-opened
    
    >
      <template v-slot:header>
        <q-item-section>
          <div class="flex items-center justify-between">
            <div class="title flex items-center">
              <q-icon
                  size="1.5rem"
                  class="block mr-16 cursor-grab handle"
                  name="svguse:/icons.svg#icon-draggable"
                  color="black"
                >
                <q-tooltip class="text-white" anchor="center right" self="bottom start" :offset="[10, 10]" style="background: rgba(0, 0, 0, 0.5);">
                    Arraste e solte para reordenar
            
            </q-tooltip>
                </q-icon> 
              <h3 class="text-title-4 font-light text-neutral-100 capitalize">
                {{ categoriaProduto.categoria.categoria_read.nome }}
      
              </h3>
            </div>

            <div class="filtro flex items-center">
              <o-button-table
                size="sm"
                toggle-color="primary"
                toggle-text-color="white"
                text-color="neutral-60"
                :model-value="status_categoria"
                @update:model-value="emit('update:status_categoria', $event)"
              >

              </o-button-table>
              <OButton size="sm" class="ml-16 !p-0">
                <q-icon
                  size="2rem"
                  class="block"
                  name="svguse:/icons.svg#icon-dots"
                  color="black"
                >
                </q-icon>
                <q-menu class="overflow-x-hidden" :auto-close="true">
                  <q-list class="select-none min-w-[100px]">
                    
                    <q-item
                      tag="label"
                      @click="emit('open-modal-edit', categoriaProduto.categoria.categoria_read.id)"
                      active-class="primary"
                    >
                      <q-item-section avatar class="flex items-center flex-row">
                        <p class="text-paragraph-2">Editar</p>
                      </q-item-section>
                    </q-item>

                    <q-item
                      tag="label"
                      @click="emit('open-delete-modal',categoriaProduto.categoria.categoria_read.id,
                          categoriaProduto.categoria.categoria_read.nome)"
                      active-class="text-orange"
                    >
                      <q-item-section avatar class="flex items-center flex-row">
                        <p class="text-paragraph-2">Excluir</p>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </OButton>
            </div>
          </div>
        </q-item-section>
      </template>

      <div
        class="mt-16"
        v-if="
          categoriaProduto.produtos.length || categoriaSelecionada?.id !== 0
        "
      >
        <TabelaCardapio
          :produtos_categoria="categoriaProduto"
          :categoria_com_produtos_filter="listaCategoriasProdutos"
          @click:deletar="(id, nome)=>emit('click:deletar',id, nome)"
        />
      </div>
    </o-accordion>
  </section>
</template>

<script setup>
import {ref} from 'vue'
import { storeToRefs } from 'pinia'
import { useCategoriasStore } from 'stores/categorias/categorias.store'
import OAccordion from 'src/components/Accordion/OAccordion.vue'
import TabelaCardapio from './TabelaCardapio/TabelaCardapio.vue'
import OButtonTable from 'src/components/ButtonTable/OButtonTable.vue'
import OButton from 'components/Button/OButton.vue'
const { categoriaSelecionada } = storeToRefs(useCategoriasStore())
const props = defineProps({
  categoriaProduto: {
    type: Object,
    required: true,
  },
  listaCategoriasProdutos: {
    type: Array,
    required: true,
  },
  status_categoria: {

    required: false,
  },
})

const emit = defineEmits(['update:status_categoria', 'open-modal-edit', 'open-delete-modal', 'click:deletar'])


</script>
