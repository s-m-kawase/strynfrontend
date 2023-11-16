<template>
  <Transition name="fade" >
    <div class="animation-container" v-if="loaded">
      <q-card
        v-show="loaded"
        class="w-[380px] h-[370px] flex flex-col items-center p-24"
      >
        <Vue3Lottie
          :animation-data="animateCozinha"
          @on-animation-loaded="loaded = true"
          style="width: 200px; height: 200px"
        />
        <h3
          ref="textRef"
          class="text-neutral-100 opacity-100 text-title-3 text-center mt-auto"
        >
          {{ text }}
        </h3>
      </q-card>
    </div>
  </Transition>
</template>

<script setup>
import animateCozinha from 'assets/lotties/cozinha.json'

import { ref, onMounted } from 'vue'
import { Vue3Lottie } from 'vue3-lottie'
import gsap from 'gsap/dist/gsap'

const loaded = ref(false)

const props = defineProps({
  arrTextos: {
    type: Array,
    required: true,
    default: () => [
      'Estamos preparando tudo para você...',
      'Só mais um pouquinho, adicionando o sal e temperos...',
      'Está quase no ponto...',
      'Hummm, que cheirinho bom...',
    ],
  },
})

const text = ref('')

const currentIndex = ref(0)

const textRef = ref(null)

const randomizedTextArray = []

/**
 * Coloca os textos em ordem aleatória
 */
const randomizeTextArray = () => {
  randomizedTextArray.value = [...props.arrTextos].sort(
    () => Math.random() - 0.5
  )
}

const changeText = () => {
  gsap.to(textRef.value, {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      text.value = randomizedTextArray.value[currentIndex.value]
      gsap.to(textRef.value, { opacity: 1, duration: 0.5, delay: 0.2 })
      currentIndex.value =
        (currentIndex.value + 1) % randomizedTextArray.value.length
      setTimeout(changeText, 5000)
    },
  })
}
onMounted(() => {
  gsap.set(textRef.value, { opacity: 0 })
  randomizeTextArray()
  changeText()
})
</script>

<style lang="sass" scoped>
svg
  width: 100% important


.animation-container
  display: flex
  justify-content: center
  align-items: center
  height: calc(100vh - var(--top-size-cozinha) - 3rem)
</style>
