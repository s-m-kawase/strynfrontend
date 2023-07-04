<template>

<div class="grid h-screen w-screen place-items-center">
    
    <div id="qr-code" class="w-[300px] h-[300px] border border-neutral-30 rounded-generic" ></div>
   <div class="flex flex-col gap-8">
    {{ link }}
    <OInput label="Mesa" v-model="mesa_input" ></OInput>
    <OButton  size="lg" @click="onClick" > Gerar Link <q-icon name="qr_code_2_add" size="1.5rem" class="ml-8" /></OButton>
   </div>


</div>

</template>

<script setup>
import QrCreator from 'qr-creator';
import {ref, computed} from 'vue';
import OButton from 'components/Button/OButton.vue';
import OInput from 'components/Input/OInput.vue';
import {useMesaStore} from 'stores/useMesa.store'


const {decodeMesa} = useMesaStore();

const mesa_input = ref('')

const link = computed(() => {
    const base = window.location.origin
    const restaurante = 7
    const cardapio = 5
    const mesa = decodeMesa(mesa_input.value)
    return `${base}/cliente/${restaurante}/${cardapio}/${mesa}/cardapio`
})

function  onClick() {
     QrCreator.render({
    text: link.value,
    radius: 0.5, // 0.0 to 0.5
    ecLevel: 'H', // L, M, Q, H
    fill: '#536DFE', // foreground color
    background: null, // color or null for transparent
    size: 300// in pixels
}, document.querySelector('#qr-code'));
 }



</script>

<style lang="scss" scoped>

</style>
