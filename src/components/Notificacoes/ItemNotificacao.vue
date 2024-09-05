<template>
  <q-item clickable v-ripple class="bg-white px-24 py-12 border-b border-neutral-30 rounded-md min-h-[4rem]">
    <q-item-section avatar top>
      <q-icon
        color="primary"
        :name="`svguse:/icons.svg#${icone_notificacao}`"
        size="1.5rem"
      />
    </q-item-section>

    <q-item-section>
      <q-item-label class="text-paragraph-2 text-neutral-100"
        >{{tipo_notificacao}}</q-item-label
      >
      <q-item-label caption class="text-paragraph-3 text-neutral-75 mt-6 "
        >{{descricao_notificacao}}</q-item-label
      >
    </q-item-section>
    <q-item-section side top>
      <q-item-label class="text-paragraph-7 text-neutral-75">{{ tempo_notificacao }}</q-item-label>
    </q-item-section>
  </q-item>
</template>


<script setup>

const props = defineProps({

  tipo_notificacao:{
    type: String,
    required: true
  },
  descricao_notificacao:{
    type: String,
    required: false
  },
  tempo_notificacao:{
    type: String,
    required: true
  },
  icone_notificacao:{
    type: String,
    required: true
  },

  
});


</script>



<style scoped>

</style>

