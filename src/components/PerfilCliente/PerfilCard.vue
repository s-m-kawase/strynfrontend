<template>
  <q-card class="card-profile" clickable v-ripple @click="handleClickChangePic">
    <q-card-section class="p-0 flex items-center">
      <q-avatar
        size="80px"
        v-if="
          user.access &&
          usuario_logado?.cliente &&
          usuario_logado?.cliente?.foto
        "
      >
        <img :src="foto" @url="foto" @imageUrl="getFoto" />
      </q-avatar>
      <q-avatar v-else size="80px" color="secondary">
        <q-icon
          size="1.5rem"
          name="svguse:/icons.svg#icon-user"
          style="--color1: rgba(var(--primary-pure))"
        ></q-icon>
      </q-avatar>
      <div class="text ml-12" v-if="user.access && usuario_logado?.cliente">
        <h3 class="text-paragraph-2 text-neutral-100">
          {{ usuario_logado?.cliente?.nome }}
        </h3>
        <p class="text-primary-pure mt-12">Alterar foto de perfil</p>
      </div>
      <div class="text ml-24" v-else>
        <p class="text-paragraph-8 text-primary-pure">Entre ou cadastrar</p>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed, ref, inject } from 'vue'

const router = useRouter()
const emits = defineEmits(['trocar-avatar'])
const route = useRoute()

const props = defineProps({
  usuario_logado: {
    type: Object,
  },
  user: {
    type: Object,
  },
})

const profileFoto = ref(null)

const foto = computed(() => {
  if (process.env.DEV && props.usuario_logado?.cliente?.foto) {
    return `http://localhost:8000${props.usuario_logado.cliente.foto}`
  } else if (!process.env.DEV && props.usuario_logado?.cliente?.foto) {
    return `${props.usuario_logado?.cliente?.foto}`
  }
  return 'https://upload.wikimedia.org/wikipedia/commons/3/3f/Placeholder_view_vector.svg'
})

const { modalAlterarFotoPerfil } = inject('modalAlterarFotoPerfil')

function handleClickChangePic() {
  if (props.user.access && props.usuario_logado?.cliente) {
    modalAlterarFotoPerfil.open({ data: { foto: foto.value } })
  } else {
    router.push({ name: 'login', params: route.params })
  }
}
</script>

<style scoped lang="sass">
.card-profile
  padding: 0.75rem 1.25rem
  box-shadow: none
  border: 1px solid rgba(var(--neutral-30), 1)
</style>
