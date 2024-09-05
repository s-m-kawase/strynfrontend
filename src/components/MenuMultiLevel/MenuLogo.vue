<template>
  <img :src="Logo" alt="" class="logo-ndt" />
</template>

<script setup>
import Logo from 'src/assets/img/logo-stryn.png'
</script>

<style lang="sass">

// Logo Estilos ====================
.OSidebar-header .logo-ndt
  // transform: translateX(-47px)

.header-top .logo-ndt
    // transform: translateX(-70px)
    --logo-color: white
.logo-ndt
    width: 64px
    height: 64px
    transition: .2s ease
    margin: 0 auto
    border-radius: 50%

.sidebar-active,
.sidebar-open
  .logo-ndt
    transform: translateX(0px)
    width: 128px
    height: 128px


//=================== pode ser removido depois
</style>
