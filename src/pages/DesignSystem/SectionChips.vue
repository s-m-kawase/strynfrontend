<template>
  <q-card class="p-16 w-full">
    <h1 class="text-title-2 mb-24">Badge, Status & Chips</h1>

    <div class="flex items-center justify-between">
      <h1 class="text-paragraph-1 mb-18">Badge</h1>
      <o-button
        secondary
        type="a"
        href="https://quasar.dev/vue-components/chip#introduction"
        target="_blank"
      >
        QDocs
        <q-icon class="!text-20" name="sym_r_arrow_outward"></q-icon>
      </o-button>
    </div>
    <o-badge size="sm" :badge="true" bg="--alert-warning">
      <template v-slot:content>Badge sm text</template>
    </o-badge>

    <o-badge size="md" :badge="true" bg="--primary-pure" color="--primary">
      <template v-slot:content>Badge MD color</template>
    </o-badge>

    <o-badge size="lg" :badge="true" bg="--alert-success">
      <template v-slot:content>Badge LG</template>
    </o-badge>

    <o-badge size="lg" :badge="true" bg="--alert-error" square>
      <template v-slot:content>Badge LG Square</template>
    </o-badge>

    <o-badge size="lg" :badge="false" bg="--alert-success">
      <template v-slot:content>
        <q-avatar icon="sym_r_star" size="1.35rem" class="m-2" /> With Icon
      </template>
    </o-badge>

    <o-badge size="lg" :badge="false" bg="--alert-success">
      <template v-slot:content>
        <q-avatar
          size="1.35rem"
          class="m-2"
          icon="img:https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/479px-WhatsApp.svg.png"
        />
        With IMG
      </template>
    </o-badge>

    <p class="mt-16 mb-8">Chip</p>
    <div class="flex gap-8">
      <o-chip size="sm" icon-right="sym_r_arrow_outward" square>Chip SM</o-chip>
      <o-chip size="md" square>Chip MD</o-chip>
      <o-chip size="lg" square>Chip LG</o-chip>
      <o-chip size="lg" icon="sym_r_done">Chip MD rounded</o-chip>
      <o-chip size="lg" icon-right="sym_r_done">Chip MD rounded</o-chip>
    </div>
    <div class="flex-col flex">
      <p class="mt-16 mb-8">clicavel com v-model</p>
      <div class="flex gap-8">
        <o-chip size="md" v-model:selected="desert.Icecream">Recentes</o-chip>
        <o-chip size="md" v-model:selected="desert.Eclair">Frete Gratis</o-chip>
        <o-chip size="md" v-model:selected="desert.Cupcake">Populares</o-chip>
      </div>
    </div>

    <p class="mt-16 mb-8">Status</p>
    <div class="flex gap-8">
      <q-badge rounded class="bg-primary-pure w-8 h-8"></q-badge>
      <q-badge rounded class="bg-alert-sucess w-8 h-8"></q-badge>
      <q-badge rounded class="bg-alert-error w-8 h-8"></q-badge>
      <q-badge rounded class="bg-alert-warning w-8 h-8"></q-badge>
    </div>

    <p class="mt-16 mb-8">Counter</p>
    <div class="flex gap-8 counter-container">
      <label class="text-paragraph-3">Label</label>
      <o-counter color="--neutral-75" @click="count--" primary>
        <q-icon size=".5rem" name="svguse:/icons.svg#icon-minus"></q-icon>
      </o-counter>

      <p class="counter-value text-paragraph-1">{{ count }}</p>
      <o-counter color="--neutral-75" @click="count++" primary>
        <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
      </o-counter>
    </div>

    <div class="flex gap-8 counter-container mt-16">
      <o-counter color="--primary" @click="count--">
        <q-icon size=".5rem" name="svguse:/icons.svg#icon-minus"></q-icon>
      </o-counter>

      <p class="counter-value text-paragraph-1">{{ count }}</p>
      <o-counter color="--primary" @click="count++">
        <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
      </o-counter>
    </div>
    <syntax-highlight :code="code"></syntax-highlight>
  </q-card>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
import OChip from 'src/components/Chip/OChip.vue'
import OCounter from 'src/components/Counter/OCounter.vue'
import SyntaxHighlight from 'src/components/DesignSystem/SyntaxHighlight.vue'
import OBadge from 'src/components/Badge/OBadge.vue'
import { ref } from 'vue'

const code = `import OBadge from "src/components/OBadge.vue";
import OCounter from "src/components/OCounter.vue";
import OChip from "src/components/OChip.vue";
// Badge -------------------
<o-badge
  size="lg"
  :badge="true"
  bg="--alert-success">
  <template v-slot:content>Tag LG</template>
</o-badge>
// size: sm, md, lg
// badge: tem ou nao a bolinha
// bg: nome da variavel css Ex: --primary-pure
// color: nome da variavel css
// slots: content

//Status
<q-badge rounded class="bg-primary-pure w-8 h-8"></q-badge>

//Counter
  <div class="flex gap-8 counter-container">
    <label class="text-paragraph-3">Label</label>
    <o-counter color="--neutral-100" @click="count--">
      <q-icon size=".5rem" name="svguse:/icons.svg#icon-minus"></q-icon>
    </o-counter>
    <p class="counter-value">{{ count }}</p>

    <o-counter color="--neutral-100" @click="count++">
      <q-icon size=".5rem" name="svguse:/icons.svg#icon-plus"></q-icon>
  </o-counter>
  </div>

//Chip
<o-chip size="md">Chip MD</o-chip>
//size: sm, md, lg
//[square] borda flat
//Chip é um q-chip por traz, portanto tem todas as props do mesmo
//[v-model:selected] https://quasar.dev/vue-components/chip#example--selected
`

const count = ref(1)

const desert = ref({
  Icecream: false,
  Eclair: false,
  Cupcake: false,
  Gingerbread: false,
})
</script>

<style lang="sass" scoped>

.counter-container
  width: max-content
  border: 1px solid rgba(1, 7, 27, 0.1)
  padding: .75rem
  align-items: center
  justify-content: space-between
  min-width:10rem
  border-radius:.1875rem
  position: relative
  height: 3rem
  label
    position: absolute
    top: -8px
    background: white
    color: rgba(var(--neutral-100), 1) !important
    font-weight: 400
  .counter-value
    font-weight: 300
    color: rgba(var(--neutral-80), 1) !important
.overlapping
  border: 2px solid white
  position: absolute
</style>
