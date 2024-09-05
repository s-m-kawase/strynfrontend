<template>
  <span v-bind="attrs" class="o-counter" :style="styleObj">
    <slot></slot>
  </span>
</template>

<script setup>
import { useAttrs } from 'vue'

const props = defineProps({
  bg: String,
  color: String,
})

const styleObj = {
  background: `rgba(var(${props.bg}), 1)`,
  color: `rgba(var(${props.color}), 1)`,
}

const attrs = useAttrs()

</script>

<style lang="sass" scoped>
.o-counter
  display: grid
  place-items: center
  text-align: center
  border-radius: 50%
  line-height: 1
  font-size: 10px
  font-weight: 600
  user-select: none
  cursor: pointer
  &[primary]
    width: 1.125rem
    height: 1.125rem
    border:  1px solid rgba(var(--neutral-80), 1) !important
</style>
