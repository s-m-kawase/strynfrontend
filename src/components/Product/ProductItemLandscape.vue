<template>
  <div
    class="w-[156px] h-[275px] border border-neutral-30 rounded-md flex flex-col items-center pt-6"
  >
    <div class="relative w-[144px] h-[168px] rounded-md overflow-hidden">
      <img
        :src="image"
        :alt="title"
        class="absolute top-0 left-0 object-cover w-full h-full"
      />

      <OButton
        size="sm"
        tertiary
        class="!w-32 !h-32 !p-0 bg-white z-2 border border-neutral-30 rounded-sm shadow-2 right-2 bottom-2 absolute"
        @click="handleClick(id)"
      >
        <q-icon size="20px" name="add"> </q-icon>
      </OButton>
    </div>
    <div class="flex flex-col gap-4 mt-6 w-full px-6">
      <p class="text-paragraph-3 two-lines">{{ title }}</p>
      <div class="text-neutral-70 text-paragraph-3">{{ amount }}</div>
    </div>
    <!--  -->
    <div
      class="flex items-end mt-auto gap-12 justify-between px-6 w-full mb-6 flex-nowrap"
    >
      <p class="text-paragraph-2 flex flex-nowrap items-end">
        <span class="text-paragraph-4 text-neutral-70 inline-block mr-2"
          >R$</span
        >{{ FMoney(price) }}
      </p>
      <p
        v-if="discount"
        class="text-paragraph-4 text-neutral-70 line-through flex flex-nowrap"
      >
        <span class="text-paragraph-4 text-neutral-70 inline-block mr-2"
          >R$</span
        >{{ FMoney(discount) }}
      </p>
    </div>
    <!--  -->
  </div>
</template>

<script setup>
import { NotifySucess } from 'src/boot/Notify'
import OButton from 'src/components/Button/OButton.vue'
import imgPlaceholder from 'src/assets/img/placeholder.png'
import GLOBAL from 'src/utils/GLOBAL'

const { FMoney } = GLOBAL

const props = defineProps({
  id: [Number, String],
  image: String,
  title: String,
  amount: String,
  price: [Number, String],
  discount: [Number, String],
  notification: String,
})

const emit = defineEmits(['click:add'])

function handleClick(id) {
  emit('click:add', id)

  NotifySucess(props.notification)
}
</script>

<style lang="scss" scoped></style>
