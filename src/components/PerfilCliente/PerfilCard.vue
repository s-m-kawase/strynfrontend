<template>
  <q-card class="card-profile" clickable v-ripple @click="$emit('trocar-avatar', 'perfil', 'Alterar foto de Perfil')">
    <q-card-section class="p-0 flex items-center">
      {{ usuario_logado?.cliente }}
      <q-avatar size="80px" v-if="user.access && usuario_logado?.cliente">
        <img :src="usuario_logado?.cliente.foto" />
      </q-avatar>
      <q-avatar v-else size="80px" color="secondary">
        <q-icon size="1.5rem" name="svguse:/icons.svg#icon-user" style="--color1: rgba(var(--primary-pure))" ></q-icon>
      </q-avatar>
      <div class="text ml-12" v-if="user.access &&  usuario_logado?.cliente">
        <h3 class="text-paragraph-2 text-neutral-100">{{  usuario_logado?.cliente?.nome }}</h3>
        <p class="text-primary-pure mt-12">Alterar foto de perfil</p>
      </div>
      <div class="text ml-24" v-else>

        <router-link :to="{name: 'login', params: route.params }" class="text-paragraph-8 text-primary-pure">
          Entre ou cadastrar
        </router-link>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>

import { useRoute } from 'vue-router';

const emits = defineEmits(['trocar-avatar'])

const route = useRoute();

const props = defineProps({
  usuario_logado: {
    type: Object,
  },
  user: {
    type: Object,

  },
})

</script>


<style scoped lang="sass">
.card-profile 
  padding: 0.75rem 1.25rem
  box-shadow: none
  border: 1px solid rgba(var(--neutral-30), 1)


</style>

