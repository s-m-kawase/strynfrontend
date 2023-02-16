<template>
  <div class="mb-[46px] relative">
    <q-header class="header-wrapper">
      <q-icon
        size="1.20rem"
        name="svguse:/icons.svg#icon-arrow-left"
        class="absolute left-20"
      ></q-icon>

      <h2 class="header-title two-lines w-full text-title-9 text-neutral-80">
        {{ title }}
      </h2>
      <p
        class="text-[#EC3539] text-paragraph-3 absolute right-20"
        v-show="showButton"
      >
        Limpar
      </p>
    </q-header>
  </div>
</template>

<script setup>
import { NotifyError } from 'src/boot/Notify'
import { ref } from 'vue'

const props = defineProps({
  title: String,
  showButton: Boolean,
})

const emit = defineEmits(['click:clear'])

function handleClick(id) {
  emit('click:clear', id)

  NotifyError(props.notification)
}
</script>

<style lang="sass" scoped>
.header-wrapper
  display: flex
  align-items: center
  gap: .75rem
  background: white
  box-shadow: 0px 1px 6px rgba(51, 119, 255, 0.08)

.header-title
  font-weight: lighter
  text-transform: uppercase
  letter-spacing: 1px
  text-align: center
  margin-inline: 36px
</style>
