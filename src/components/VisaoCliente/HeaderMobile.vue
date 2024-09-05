<template>
  <q-header class="header-wrapper lg:max-w-[350px] lg:mx-auto">
    <OButton
      size="md"
      class="h-40 w-40 left-8 absolute top-0 bottom-0 my-auto"
      tertiary
      @click="$emit('click:close')"
    >
      <q-icon
        v-if="showArrow"
        size="1.20rem"
        name="svguse:/icons.svg#icon-arrow-left"
        class="block m-auto"
      ></q-icon>
    </OButton>

    <h2
      class="header-title two-lines w-full text-title-9 text-neutral-80 max-w-[263px] mx-auto"
    >
      {{ title }}
    </h2>
    <p
      class="text-[#EC3539] text-paragraph-3 absolute right-20"
      v-show="showButton"
      @click="$emit('click:limpar')"
    >
      Limpar
    </p>
  </q-header>
</template>

<script setup>
import { NotifyError } from 'src/boot/Notify'
import { ref } from 'vue'
import OButton from 'src/components/Button/OButton.vue'

const props = defineProps({
  title: String,
  showButton: Boolean,
  showArrow:{
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['click:close', "click:limpar"])

// function handleClick(id) {
//   emit('click:clear', id)

//   NotifyError(props.notification)
// }
</script>

<style lang="sass" scoped>
.header-wrapper
  display: flex
  align-items: center
  gap: .75rem
  background: white
  box-shadow: 0px 1px 6px rgba(51, 119, 255, 0.08)
  position: fixed
  top: 0
  left: 0
  width: 100%
  height: 64px

.header-title
  font-weight: 300
  text-transform: uppercase
  letter-spacing: 0.08em
  text-align: center
</style>
