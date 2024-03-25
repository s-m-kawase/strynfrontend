<template>
  <div>TESTE</div>
</template>

<script setup>
import { useInterval } from '@vueuse/core'
import GLOBAL from 'utils/GLOBAL'
import { ref } from 'vue'

const maiorID = ref(null)
const {notificationSound} = GLOBAL
function requests(pause, resume) {
  pause()
  console.log({ pause, resume })
  notificationSound()
  resume()
}
function initInterval() {
  const { pause, resume } = useInterval(() => requests(pause, resume), 30000)
}
</script>

<style lang="scss" scoped></style>
