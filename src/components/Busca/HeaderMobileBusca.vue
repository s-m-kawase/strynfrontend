<template>
  <q-header class="header-wrapper lg:max-w-[350px] lg:mx-auto">
    <o-input
          class="flex-1"
          size="lg"
          debounce="300"
          :model-value="searchTerm"
          @update:model-value="(value) => emit('update:searchTerm', value)"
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
  
    <OButton type="button"  class="w-full text-paragraph-5 bg-alert-green" size="md" v-if="false">
      Item adicionado à sacola
    </OButton>
  </q-header>
</template>

<script setup>
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'


const props = defineProps({
  title: String,
  showButton: Boolean,
  searchTerm: String,
})

const emit = defineEmits([
  'click:close',
  'click:limpar',
  'update:searchTerm',
  'handleSearch',
])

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
