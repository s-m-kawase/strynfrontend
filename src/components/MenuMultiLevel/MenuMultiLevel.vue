<template>
  <aside
    class="OSidebar"
    ref="sidebar"
    level="0"
    @mouseenter="GLOBAL.debounce(100, handleMouseEnter, 'sideTime')()"
    @mouseleave="GLOBAL.debounce(50, handleMouseLeave, 'sideTime')()"
  >
    <header class="OSidebar-header" v-if="showHeader">
      <MenuLogo />
    </header>

    <section>
      <q-list class="Nv0-ul" tag="ul">
        <MenuLi
          v-for="(Nv0, index) in hasPermissions"
          :key="Nv0.title + index"
          :data="Nv0"
          :sidebar="sidebar"
          @Nv0Click="() => handleClick(true, Nv0)"
          @click="(e) => Nv0HandleClick(e, Nv0)"
          :showHeader="showHeader"
        >
          <q-item-section v-if="Nv0.icon" avatar class="min-w-32 pl-10">
            <q-icon size="24px" color="primary" :name="Nv0.icon"></q-icon>
          </q-item-section>

          <q-item-section class="Nv0-text">
            <p class="one-line">{{ Nv0.title }}</p>
          </q-item-section>

          <q-item-section v-if="Nv0.submenu" avatar class="opacity-50">
            <q-icon size="1rem" name="sym_r_navigate_next"></q-icon>
          </q-item-section>
        </MenuLi>
      </q-list>
    </section>
  </aside>
  <Teleport to="body">
    <span
      v-if="state.open"
      class="OSidebar-deep"
      @click="() => handleClick(false)"
    ></span>
  </Teleport>
</template>

<script setup>
import { onMounted, ref, watch, onUnmounted, nextTick , computed } from 'vue'
import { useRoute, onBeforeRouteLeave, onBeforeRouteUpdate, useRouter } from 'vue-router'

import MenuLogo from './MenuLogo.vue'
import MenuLi from './MenuLi.vue'

import GLOBAL from 'src/utils/GLOBAL'
import logoAnimation from 'src/utils/animation/logo'

import { useMenuStore } from 'src/stores/menu/menu.store'
import { storeToRefs } from 'pinia'
import { encode } from 'utils/crypto'
import { useCardapioStore } from 'stores/cardapio/cardapio.store'

const { handleUpdateState } = useMenuStore()
const { state } = storeToRefs(useMenuStore())
const {ultimoCardapio} = storeToRefs(useCardapioStore())



const liProps = (obj) => {
  if (obj.external) {
    obj.href = obj.external
    obj.tag = 'a'
    obj.target = '_blank'
  }
  return obj
}

const props = defineProps({
  menu: Array,
})

const menuList = ref(props.menu)
const showHeader = ref(true)
const sidebar = ref(null)

const hasPermissions = computed(() => {
  const permissionsAllowed = [
    'cozinha',
    'gestor de pedidos',
    'gestor restaurante',
  ]

  const allPermissions = menuList.value.map((i) => {
    return i.permission
  })

  const settedPermissions = allPermissions.forEach((i, idx) => {
    const hasPermission = i.some((j) => {
      return permissionsAllowed.includes(j)
    })

    if (!hasPermission) {
      menuList.value.splice(idx, 1)
    }

    console.log('permi', hasPermission);

    return hasPermission
  })

  console.log('hasPermissions', settedPermissions);

  return menuList.value
})

let $ = {}
let animate

onMounted(() => {
  $ = {
    Nv0: sidebar.value,
    body: document.body,
  }

  setTimeout(() => {
    handleUpdateState({ passive: false })
  }, 300)

  window.animaa = animate
})

watch(showHeader, () => {
  if (!showHeader.value) {
    $.body.classList.add('showHeader')
  } else {
    $.body.classList.remove('showHeader')
  }
})

watch(
  () => state.value.open,
  (open) => {
    if (open) {
      $.body.classList.add('sidebar-open')
    } else {
      $.body.classList.remove('sidebar-open')
      handleUpdateState({ hover: false })
      toggleActiveOnLis()
    }
  }
)

watch(
  () => state.value.hover,
  (hover) => {
    if (hover) {
      $.body.classList.add('sidebar-active')
    } else {
      $.body.classList.remove('sidebar-active')
    }
  }
)

watch(
  () => state,
  (v) => {
    console.log('passive', v.value.passive)
  },
  { deep: true }
)

onBeforeRouteLeave(() => {
  // state.value = {
  //   hover: false,
  //   open: false,
  //   passive: true,
  // }
  handleUpdateState({
    hover: false,
    open: false,
    passive: true,
  })
})

onUnmounted(() => {
  // state.value = {
  //   hover: false,
  //   open: false,
  //   passive: true,
  // }
  handleUpdateState({
    hover: false,
    open: false,
    passive: true,
  })
  console.log('desmontou')
  // animate.logoAnimationToNDT.seek()
  // animate.logoAnimationToNovadata.seek(0)
})

function handleMouseEnter() {
  if (state.value.passive) return
  // state.value.hover = true
  handleUpdateState({
    hover: true,
  })
}

function pathTo(i) {
  const params = i?.params || {}
  const opts = i?.opts || {}
  console.log({name:i.name});

  if(i.name === 'cardapio-cliente') {
    params.cardapio = encode(ultimoCardapio.value?.id)
    params.restaurante = encode(ultimoCardapio.value?.restaurante)

  }

  const obj =  {
    name: i.name,
    params,
    ...opts,
  }

  return obj
}

function handleMouseLeave() {
  if (state.value.open || state.value.passive) return
  handleUpdateState({
    hover: false,
  })
}
const router = useRouter()

async function handleClick(val, Nv0) {

  if (state.value.passive) return
  
  handleUpdateState({
    open: val,
  })

  if(Nv0){
    router.push(pathTo(Nv0))
  }



}

function Nv0HandleClick({ currentTarget }, Nv0) {
  if (Nv0.name) {
    GLOBAL.debounce(0, handleClick, 'sideTime')(false, Nv0)
  }
  toggleActiveOnLis(currentTarget)
}

function toggleActiveOnLis(current) {
  document
    .querySelectorAll('.Nv0-ul > li')
    .forEach((i) => i.classList.remove('active'))
  if (current) current.classList.add('active')
}
</script>

<style lang="sass">
:root
  --Nv0-sidebar-width: 5rem
  --Nv0-sidebar-width-open: 21.25rem
  --Nv0-sidebar-transition: cubic-bezier(.4,0,.2,1)
  --Nv0-sidebar-border:1px solid rgba(var(--neutral-100),0.1)
  --Nv0-sidebar-z-index: 9010
  --Nv0-sidebar-overflow: hidden
  --Nv1-sidebar-width: 21.25rem
  --Nv1-sidebar-z-index: 9019
  --Nv2-sidebar-z-index: 9018
  --z-index-deep: 9000
  --sidebar-top:0
  --sidebar-header-height: 5.4375rem
  @media (max-width:1180px)
    --Nv0-sidebar-width: 0px

.body--light
  --logo-color: #000
  --sidebar-bg: rgb(var(--white))
  --Nv1-sidebar-bg: rgb(var(--white))
  --Nv2-sidebar-bg: rgb(var(--white))

.body--dark
  --logo-color: white
  --sidebar-bg: rgb(var(--d-neutral-10))
  --Nv1-sidebar-bg: rgb(var(--d-neutral-20))
  --Nv2-sidebar-bg: rgb(var(--d-neutral-30))
  --Nv0-sidebar-border:1px solid rgba(var(--white),0.05)

.OSidebar
  position: fixed
  height: 100vh
  left: 0
  top: var(--sidebar-top)
  width: var(--Nv0-sidebar-width)
  z-index: var(--Nv0-sidebar-z-index)
  background: var(--sidebar-bg)
  transition:.2s  var(--Nv0-sidebar-transition)
  border-right: var(--Nv0-sidebar-border)
  transition-property: width
  overflow: var(--Nv0-sidebar-overflow)
  display: flex
  flex-direction: column

  .showHeader &
    --sidebar-top:51px

  .sidebar-active &
    width: var(--Nv0-sidebar-width-open)
    --Nv0-sidebar-overflow: initial

  .sidebar-open &
    width: var(--Nv0-sidebar-width-open)

// Header
.OSidebar-header
  padding: .75rem .5rem
  border-bottom: var(--Nv0-sidebar-border)
  height: 160px
  display: flex
  flex-direction: column
  justify-content: center
  // height: var(--sidebar-header-height)

//itens
.Nv0-ul
  margin-top: 2rem
.Nv0-li
  white-space: nowrap
.Nv0-text
  opacity: 0
  transition: opacity .2s ease

.sidebar-active,
.sidebar-open
  .OSidebar
    .Nv0-text
      opacity: 1

// Fundo
.OSidebar-deep
  width: 100vw
  height: 100vh
  background: rgba(0,0,0,0.1)
  z-index: var(--z-index-deep)
  position: fixed
  cursor: pointer
  top: var(--sidebar-top)
  left: 0
  backdrop-filter: blur(10px)
</style>
