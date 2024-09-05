<template>
  <q-item
    clickable
    v-ripple
    class="item-sacola border border-neutral-30 bg-white"
    @click="$emit('click:open')"
  >
    <q-item-section>
      <p class="text-neutral-75 text-paragraph-4">{{ subtitle }}</p>
      <p class="text-neutral-100 text-title-6 mt-2">{{ title }}</p>
    </q-item-section>

    <q-item-section side>
      <q-icon
        size="1.5rem"
        name="svguse:/icons.svg#icon-clock"
        class="absolute right-12"
        v-show="showIcon"
      ></q-icon>
    </q-item-section>

    <OButton tertiary size="sm" height="md" class="text-title-9" type="button">
      {{ buttonMessage }}
    </OButton>
  </q-item>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'


const props = defineProps({
  id: [Number, String],
  subtitle: String,
  title: [String, Number],
  buttonMessage: String,
  showIcon: Boolean,
})

const emit = defineEmits(['click:open'])
</script>

<style lang="sass" scoped>
.item-pedidoAtual
  border-radius: 6px
  display: flex
  justify-content: space-between
  align-items: center
  background: white
  position: relative
  padding: 12px
</style>
