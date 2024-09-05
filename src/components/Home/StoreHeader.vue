<template>
  <q-header class="store-header relative !top-0">
    <q-img
      v-if="restaurante"
      :src="restaurante.baner"
      alt="Foto de capa do restaurante"
      class="capa-restaurante"
      height="100%"
    />
    <!-- <p class="texto-banner text-neutral-100" @click="(evt)=> handleClickChangePic('capa', 'Alterar foto de Capa' , evt)">Clique para alterar a foto de capa.</p> -->
    <div class="icon-camera-capa bg-primary-pure" @click="handleClickChangePic('capa', 'Alterar foto de Capa')">
      <q-icon name="photo_camera" size="20px" class="absolute" color="white" />
    </div>
    <div
      class="flex items-center justify-between w-full py-40 conteudo-banner z-20"
    >
      <div class="main-container">
        <div class="flex items-center">
          <q-avatar
            class="avatar-restaurante"
            size="64px"
            @click="
                handleClickChangePic('avatar', 'Alterar foto de Avatar')
            "
          >
            <q-img
              v-if="restaurante"
              :src="restaurante.logo ? restaurante.logo : imgPlaceholder"
              alt="Foto do Restaurante"
              class="object-cover"
              height="100%"
            ></q-img>
            <q-img v-else :src="imgPlaceholder" alt="Foto provisória"></q-img>
            <div class="icon-camera bg-primary-pure">
              <q-icon
                name="photo_camera"
                size="16px"
                class="absolute"
                color="white"
              />
            </div>
          </q-avatar>
          <div class="flex items-center">
            <h1 class="ml-12 text-title-2 text-neutral-100 !font-light z-10" >
            {{ restaurante?.nome ? restaurante.nome : '-' }}
          </h1>
          <!-- <q-icon class="ml-12" size="24px" name="svguse:/icons.svg#icon-editar"></q-icon> -->
          </div>
         
        </div>
      </div>
    </div>
  </q-header>
</template>

<script setup>
import { ref, inject, computed } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
const emit = defineEmits(['tree-points-click'])
const tab = ref('quadro')

const restaurante = inject('restaurante')

const restaurante_logo = computed(() => {
  return restaurante.value.logo
})

const { modalPhotoUpload } = inject('modalPhotoUpload')

function handleClickChangePic(situation, texto) {
  const situationObj = {
    situation,
    texto,
  }
  modalPhotoUpload.open({ data: { situationObj } })
}
</script>

<style lang="sass">
:root
  --store-header-bg: linear-gradient(90.4deg, rgba(77, 29, 215, 0.1) -0.7%, rgba(51, 119, 255, 0.1) 100%)
  --header-color: rgb(var(--neutral-60))
  --header-kanban-height: 8.75rem

.texto-banner
  opacity: 0
  position: absolute
  top: 50%
  left: 50%
  transform: translate(-50%, -50%)
  z-index: 20
  transition: opacity .3s ease-in-out

.store-header
  height: var(--header-kanban-height)
  // top: 2.5rem
  display: flex
  align-items: center
  // padding: .5625rem 1rem
  background: var(--store-header-bg)
  // width: calc(100% - var(--Nv0-sidebar-width))
  // margin-left: auto
  color: var(--header-color)
  border-bottom: 1px solid rgba(var(--white),0.1) !important
  cursor: pointer
  &:hover
    .icon-camera-capa
      opacity: 1
    &::after
      backdrop-filter: blur(10px)

  &::after
    content: ''
    position: absolute
    top: 0
    bottom: 0
    left: 0
    width: 100%
    height: 100%
    background: rgba(var(--white),0.6)
    z-index: 11
    transition: backdrop-filter .3s ease-in-out
  @media (max-width: 1032px)
    top: 1.5rem !important

  .icon-camera-capa
    width: 2.5rem
    height: 2.5rem
    display: grid
    place-items: center
    border-radius: 50%
    position: absolute
    top: 1rem
    right: 1rem
    opacity: 0
    transition: opacity .3s ease-in-out
    z-index: 25



  .conteudo-banner
    transition: opacity .3s ease-in-out

  .capa-restaurante
    position: absolute
    top: 0
    object-fit: cover

  .avatar-restaurante
    cursor: pointer
    z-index: 10
    &:hover
      .icon-camera
        opacity: 1
    .icon-camera
      width: 1.5rem
      height: 1.5rem
      display: grid
      place-items: center
      border-radius: 50%
      position: absolute
      bottom: 0
      right: 0
      opacity: 0
      transition: opacity .3s ease-in-out



  .q-breadcrumbs
    .q-breadcrumbs__separator
      color: var(--breadcrumb-color)
    .q-breadcrumbs__el
      color: var(--breadcrumb-color)
</style>
