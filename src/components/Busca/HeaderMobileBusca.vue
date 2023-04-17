<template>
  <q-header class="header-wrapper">
    <o-input
          class="flex-1"
          size="lg"
          debounce="300"
          v-model="search"
          @update:model-value="$emit('search', search)"
          placeholder="Busque por categoria, nome.."
          clearable
          clear-icon="close"
        >
          <template v-slot:prepend>
            <q-icon
              class="h-full"
              size="1.2rem"
              name="svguse:/icons.svg#icon-search"
            ></q-icon>
          </template>
          </o-input>

    <!-- <h2
      class="header-title two-lines w-full text-title-9 text-neutral-80 max-w-[263px] mx-auto"
    >
      {{ title }}
    </h2> -->

  </q-header>
</template>

<script setup>
import { NotifyError } from 'src/boot/Notify'
import { ref } from 'vue'
import OInput from 'src/components/Input/OInput.vue'

const search = ref('')


const props = defineProps({
  title: String,
  showButton: Boolean,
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
  height: 80px
  padding: 1rem 1.25rem

.header-title
  font-weight: 300
  text-transform: uppercase
  letter-spacing: 0.08em
  text-align: center
</style>
