<template>
  <q-item clickable v-ripple class="bg-white px-24 py-12 border border-neutral-30 rounded-md min-h-[4rem]" @click="$emit('logout', is_red)">
    <q-item-section avatar>
      <q-icon
        color="primary"
        :name="`svguse:/icons.svg#${icon}`"
        size="1.5rem"
      />
    </q-item-section>

    <q-item-section>
      <q-item-label class="text-paragraph-2 text-neutral-100" :class="is_red ? 'text-negative' : 'text-neutral-100'"
        >{{nome_menu}}</q-item-label
      >
      <q-item-label caption class="text-paragraph-3 text-neutral-75 " v-if="mostrar_descricao"
        >{{descricao_menu}}</q-item-label
      >
    </q-item-section>
    <q-item-section side v-if="!is_red">
      <q-icon size="12px" name="arrow_forward_ios"></q-icon>
    </q-item-section>
  </q-item>
</template>

<script setup>
const props = defineProps({
  icon: {
    default: 'icon-bell-notifications',
  },
  nome_menu:{
    type: String,
    required: true
  },
  descricao_menu:{
    type: String,
  },
  mostrar_descricao:{
    type: Boolean,
  },
  is_red: {
    type: Boolean,
    default: false,
  }
  
});


const emits = defineEmits(['logout']);

</script>
