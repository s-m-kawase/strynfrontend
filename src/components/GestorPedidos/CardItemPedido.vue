<template>
  <q-item class="card-pedido" clickable>
    <q-item-section >
      <q-item-label class="text-title-4 text-neutral-100">Leandro</q-item-label>
      <q-item-label caption
        >
        <div class="flex items-center flex-nowrap">
          <p class="text-paragraph-1 text-neutral-100">Entregar até 12:49</p>
        <span class="block ml-8 text-neutral-75 text-paragraph-3">#0005</span>
        </div>

          
        </q-item-label
      >
    </q-item-section>

    <q-item-section side top>
      <q-item-label caption>
        <o-badge  size="sm" text-color="white">
          <template v-slot:content>          Em preparo</template>

        </o-badge>
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import OBadge from "src/components/Badge/OBadge.vue";

</script>


<style scoped lang="sass">
.card-pedido
  padding: 1rem
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: 4px
  transition: .3s ease
  cursor: pointer
  &:not(:first-child)
    margin-top: .75rem
  &:hover
    border-color: rgba(var(--neutral-30), .5)
    box-shadow: 0px 6px 10px rgba(1, 7, 27, 0.08), 0px 1px 18px rgba(1, 7, 27, 0.06), 0px 3px 5px rgba(1, 7, 27, 0.1)



</style>
