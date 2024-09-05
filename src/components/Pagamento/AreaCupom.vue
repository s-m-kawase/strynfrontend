<template>
  <q-card class="card-cupom" flat>
    <q-card-section
      class="card-cupom-header border-b border-b-neutral-30 border-dashed"
    >
      <h3 class="text-neutral-100 text-title-6">Cupom de desconto</h3>
    </q-card-section>
    <div class="card-cupom-content">
      <div class="card-cupom-content-wrapper">
        <o-input
          size="md"
          type="text"
          name="name"
          :model-value="cupom"
          @update:model-value="(value) => $emit('update:cupom', value)"
          :disable="cupomObj?.cupom_valido"
        />
        <OButton
          primary
          size="md"
          type="button"
          class="w-full"
          :loading="loading"
          :disabled="cupomObj?.cupom_valido"
          @click="$emit('validar-cupom', sacola.id, cupom)"
        >
          <span
            class="text-paragraph-3 !font-normal"
          
          >
            Validar</span
          >
        </OButton>
      </div>
      <q-list  v-if="sacola.cupom">
        <q-item clickable class="p-0">
          <q-item-section avatar >
            <OButton size="sm" secondary class="!py-0 px-20" @click="$emit('remover-cupom', sacola.id)">
              <q-icon size="20px" name="delete"> </q-icon>
            </OButton>
          </q-item-section>

          <q-item-section>
            <q-item-label> {{ sacola.cupom_read.cod_cupom }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>

      <template v-if="cupomObj">
        <p
          class="inline-flex items-center text-paragraph-3 mt-6"
          :class="
            cupomObj?.cupom_valido ? 'text-alert-green' : 'text-alert-error'
          "
        >
          <q-icon
            size="1.25rem"
            :name="cupomObj?.cupom_valido ? 'check' : 'close'"
          ></q-icon>
          {{ cupomObj?.mensagem }}
        </p>
      </template>
    </div>
  </q-card>
</template>

<script setup>
import { inject } from 'vue'
import OButton from 'components/Button/OButton.vue'
import OInput from 'components/Input/OInput.vue'

const sacola = inject('sacola')

const props = defineProps({
  cupom: {
    type: String,
  },
  cupomObj: {
    type: Object,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['update:cupom', 'validar-cupom', 'remover-cupom'])
</script>

<style scoped lang="sass">
.card-cupom
  background-color: rgba(var(--white), 1)
  border-radius: 6px
  border: 1px solid rgba(var(--neutral-30), 1)
  &-header
    display: flex
    justify-content: space-between
    align-items: center
    padding: .75rem
  &-content
    padding: .75rem
    &-wrapper
      display: grid
      grid-template-columns: 1fr 4.1875rem
      gap: .375rem
</style>
