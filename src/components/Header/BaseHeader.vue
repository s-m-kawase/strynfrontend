<template>
  <q-header class="base-header">
    <div class="base-header-wrapper" :class="{'!justify-center': $route.path === '/gestor-pedidos' && $q.screen.lt.md}">
      <q-icon
        size="2.5rem"
        class="-ml-[7px] mr-8 hidden md2:!block"
        @click="handleClick"
        name="svguse:/icons.svg#icon_list_header"
        v-if="$route.path !== '/gestor-pedidos'"
      ></q-icon>

      <!-- Breadcrumbs -->
      <template v-if="$route.path === '/gestor-pedidos' && $q.screen.lt.md" >
        <p class="text-neutral-75 text-paragraph-6 uppercase">Lista de Pedidos</p>

      </template>
      <template v-else>

        <q-breadcrumbs separator=">" class="bread"  >
          <q-breadcrumbs-el
            v-for="item in $route.meta.breadcrumbs"
            :label="item.label"
            :to="{ name: item.name }"
            :key="item.name"
            :exact="false"
          />
        </q-breadcrumbs>
        <q-space></q-space>
        <div class="flex gap-8 items-center" style="--neutral-100: var(--white)">
         Bem vindo, {{ usuarioLogado?.usuario?.username }}
          <OButton
            class="text-neutral-10 w-32 h-32 !p-0"
            tertiary
            rounded
            size="sm"
          >
            <!-- <q-icon name="sym_r_person"> </q-icon> -->
            <q-avatar size="2rem" class="border">
              <q-badge rounded class="bg-primary-pure w-8 h-8" floating></q-badge>
              <img
                :src="userPlaceholder"
                alt="Foto do usuário"
              />
            </q-avatar>
            <BaseHeaderMenu></BaseHeaderMenu>
        </OButton>
        
        </div>
      </template>

      <!-- Avatar -->
    </div>
  </q-header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useMenuStore } from 'src/stores/menu/menu.store'
import { storeToRefs } from 'pinia'
import { inject } from 'vue'
import OInput from 'src/components/Input/OInput.vue'
import OButton from 'src/components/Button/OButton.vue'
import BaseHeaderMenu from './BaseHeaderMenu.vue'
import userPlaceholder from 'src/assets/img/user-placeholder.png'

const { handleUpdateState } = useMenuStore()
const { state } = storeToRefs(useMenuStore())

const usuarioLogado = inject('usuarioLogado')

const router = useRouter()
const handleClick = () => {
  handleUpdateState({ open: true })
  // document.querySelector('.logo').classList.add('logo-open')
}

</script>

<style lang="sass">
:root
  --header-bg-base: rgb(var(--white))
  --header-color: rgb(var(--neutral-60))
  --breadcrumb-color: rgba(var(--neutral-75))
  --header-base-height: 2.5rem
  --header-base-height-mobile: 4rem



.base-header
  height: var(--header-base-height)
  display: flex
  align-items: center
  padding: .5625rem 1rem
  background: var(--header-bg-base)
  width: calc(100% - var(--Nv0-sidebar-width))
  margin-left: auto
  color: var(--header-color)
  border-bottom: 1px solid rgba(var(--neutral-30))
  // border-bottom: 1px solid rgba(var(--white),0.1) !important
  @media (max-width: 1023px)
    height: var(--header-base-height-mobile)
    // padding: 0 1rem
    // .bread
    //   display: none
  &-wrapper
    display: flex
    align-items: center
    justify-content: space-between
    width: 100%



  .q-breadcrumbs
    .q-breadcrumbs__separator
      color: var(--breadcrumb-color)
    .q-breadcrumbs__el
      color: var(--breadcrumb-color)
</style>
