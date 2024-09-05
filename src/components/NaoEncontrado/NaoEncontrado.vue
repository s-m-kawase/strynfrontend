<template>
  <q-page class="flex flex-col justify-center">
    <div>
      <div class="p-20 flex justify-center flex-col items-center">
        <q-icon size="96px" :name="`svguse:/icons.svg#${icon}`"></q-icon>
        <p
          class="text-neutral-100 text-paragraph-2 max-w-[150px] text-center mt-32"
        >
          {{ text }}
        </p>
        <p
          class="text-neutral-75 text-paragraph-3 max-w-[150px] text-center mt-12"
        >
          {{ description }}
        </p>
        <div class="flex justify-between gap-6 mt-32">
          <div
            class="w-4 h-4 bg-neutral-50 rounded-full"
            v-for="n in 5"
            :key="n"
          ></div>
        </div>
      </div>
      <slot></slot>
    </div>
  </q-page>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
const props = defineProps({
  icon: {
    type: String,
    default: 'icon-circle-delete-cross',
  },
  text: {
    type: String,
  },
  description: {
    type: String,
  },
})
</script>

<style lang="sass" scoped></style>
