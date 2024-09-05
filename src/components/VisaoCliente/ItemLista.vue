<template>
  <q-item
    clickable
    v-ripple
    class="item-container border-b border-neutral-30"
    @click="(e) => $emit('click:open', id, id_item_cardapio, e)"
  >
    <q-avatar rounded class="w-[64px] h-[64px] overflow-hidden">
      <img :src="foto" class="w-full h-full object-cover" />
    </q-avatar>

    <q-item-section>
      <div class="item-header">
        <h4 class="text-title-9 text-neutral-100">
          {{ title }}
        </h4>
        <div class="actions flex items-center flex-nowrap">

          <q-btn
            color="neutral-30"
            outline
            class="rounded-md p-6 botao-editar mr-8"
            @click="(e) => $emit('click:open', id, id_item_cardapio, e)"
          >
            <q-icon size="20px" name="svguse:/icons.svg#icon-editar"></q-icon>
          </q-btn>
          <q-btn
            color="neutral-30"
            outline
            class="rounded-md p-6 botao-remover"
            @click="(e) => $emit('remover_item', id, id_item_cardapio, e)"
          >
            <q-icon size="20px" name="delete" color="primary"> </q-icon>
          </q-btn>
        </div>
      </div>
      <template v-if="complementos">
        <p
          class="text-paragraph-3 text-neutral-75"
          v-for="{ complemento, quantidade } in complementos"
          :key="complemento"
        >
          {{ quantidade }}x {{ complemento }}
        </p>
        <p class="text-paragraph-3 text-neutral-75 mt-8" v-if="observacao">
          Obs: {{ observacao }}
        </p>
      </template>

      <div class="flex justify-between items-end mt-12">
        <p class="text-paragraph-2 text-neutral-100 flex flex-nowrap items-end">
          <span class="text-paragraph-4 text-neutral-70 inline-block mr-2"
            >R$</span
          >{{ FMoney(price) }}
        </p>
        <ButtonCounter
          :quantidade="quantidade"
          @increment="$emit('increment')"
          @decrement="$emit('decrement')"
      
        />
      </div>
    </q-item-section>
  </q-item>
</template>

<script setup>
import ButtonCounter from 'src/components/ButtonCounter/ButtonCounter.vue'
import GLOBAL from 'src/utils/GLOBAL'
import { ref, computed } from 'vue'
const { FMoney } = GLOBAL

const props = defineProps({
  id: [Number, String],
  id_item_cardapio: [Number, String],
  image: String,
  title: String,
  complementos: Array,
  foto: String,
  price: [Number, String],
  quantidade: [Number, String],
  observacao: String,
})

const emit = defineEmits([
  'increment',
  'decrement',
  'remover_item',
  'click:open',
])

const complementosFiltrados = computed(() => {
  const complementosPorId = props.complementos.reduce((acc, complemento) => {
    acc[complemento.id] = complemento
    return acc
  }, {})
  return Object.values(complementosPorId)
})
</script>

<style lang="sass" scoped>
.item-container
  display: flex
  align-items: flex-start
  margin-inline: .375rem
  margin-top: 0
  gap: 12px
  padding: 24px 20px

.item-header
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: flex-start

.addItems
  padding: .75rem
  text-align: center
  margin-block: 4px 12px
</style>
