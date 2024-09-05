<template>
  <div class="card-categoria">
    <q-img
      src="https://cdn.quasar.dev/img/parallax2.jpg"
      class="rounded-md h-80 object-cover"
    >
      <div class="absolute-full text-paragraph-8 flex">{{nome}}</div>
  </q-img>
  </div>
</template>

<script setup>
import {ref} from 'vue';

const props = defineProps({
  nome: {
    type: String,
    required: true
  },
  id: {
    type: [String, Number],
    required: true
  }
})

</script>

<style lang="sass" scoped></style>
