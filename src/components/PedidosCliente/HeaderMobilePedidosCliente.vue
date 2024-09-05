<template>
  <q-header class="header-wrapper lg:max-w-[350px] lg:mx-auto">
    <div class="titulo">
      <h2
        class="header-title two-lines w-full text-title-9 text-neutral-80 max-w-[263px] mx-auto"
      >
        {{ title }}
      </h2>
    </div>
    <OTabs :model-value="tab"  class="pt-12" dense>
      <q-tab name="historico" label="Histórico" @click="selectTab('historico')"> </q-tab>
      <q-tab name="andamento" label="Em andamento" @click="selectTab('andamento')"> </q-tab>
    </OTabs>
  </q-header>
</template>

<script setup>
import { NotifyError } from 'src/boot/Notify'
import { ref } from 'vue'
import OTabs from 'src/components/Tabs/OTabs.vue'
import OButton from 'src/components/Button/OButton.vue'

const props = defineProps({
  title: String,
  tab: String,

})

const emit = defineEmits(['update_tab'])

function selectTab(tab) {
  emit('update_tab', tab)
}



</script>

<style lang="sass" scoped>
.header-wrapper
  display: flex
  flex-direction: column
  padding-top: .75rem
  background: white
  box-shadow: 0px 1px 6px rgba(51, 119, 255, 0.08)
  position: fixed
  top: 0
  left: 0
  width: 100%
  height: 80px

.header-title
  font-weight: 300
  text-transform: uppercase
  letter-spacing: 0.08em
  text-align: center

.q-tabs
  height: 100%
</style>
