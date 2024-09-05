<template>
  <q-select
    ref="componentRef"
    :class="'size-' + attrs.size"
    :size="null"
    v-bind="attrs"
    popup-content-class="select-menu"
    @filter="filterFn"
  >
    <template v-for="slot in Object.keys(slots)" #[slot]="slotProps">
      <slot :name="slot" v-bind="slotProps"></slot>
    </template>
  </q-select>
</template>

<script setup>
import { useSlots, useAttrs, ref, onMounted, watch } from 'vue'

const slots = useSlots()
const attrs = useAttrs()
const componentRef = ref(null)
const options = ref(attrs.options)

let stringOptions = attrs.options

watch(
  () => attrs.options,
  (v) => {
    options.value = v
    stringOptions = v
  },
  {
    deep: true,
  }
)

defineExpose({ componentRef })

function filterFn(val, update, abort) {
  update(() => {
    if (!val) {
      options.value = stringOptions
      return
    }
    console.log(
      'entrei filter',
      val,
      stringOptions.filter(
        (v) => String(v.nome).toLowerCase().indexOf(val.toLowerCase()) > -1
      )
    )
    const needle = val.toLowerCase()
    options.value = stringOptions.filter(
      (v) => String(v.nome).toLowerCase().indexOf(needle) > -1
    )
  })
}
</script>

<!-- <script>
export default { inheritAttrs: false }
</script>

<script setup>
import { useSlots, useAttrs, ref, onMounted } from 'vue'

const slots = useSlots()
const attrs = useAttrs()
const componentRef = ref(null)

defineExpose({ componentRef })
</script> -->

<style lang="sass"></style>
