<template>
    <q-list class="bg-white border-b border-b-neutral-30 mt-64">
      <ItemLista
        v-for="item in itemsProducts"
        :key="item.key"
        :id="item.id"
        :title="item.title"
        :ingredients="item.ingredients"
        :price="item.price"
        :image="item.image"
      />
  
      <q-item clickable v-ripple href="https://google.com" class="addItems">
        <q-item-section>
          <p class="text-primary-pure text-paragraph-3 !font-normal">
            Adicionar mais itens
          </p>
        </q-item-section>
      </q-item>
    </q-list>
  
    <!-- <q-list bordered class="mt-12 bg-white">
      <p class="text-neutral-100 text-title-6 px-20 mb-12 mt-20">
        Acrescente ao seu pedido
      </p>
  
      <div
        class="flex gap-16 flex-nowrap overflow-x-auto snap-x snap-proximity pb-20"
      >
        <ProductItemLandscape
          v-for="n in 10"
          :key="n"
          :id="n"
          title="Whisky Black Label 12 Anos Whisky Black Label 12 Anos Whisky Black Label 12 Anos"
          :price="2300.9"
          :discount="3000.0"
          amount="1L"
          :image="coca"
          :class="slide"
          notification="Teste"
          @click:add="handleClick"
          @click="$NotifySucess('Item adicionado com sucesso!')"
        />
      </div>
    </q-list> -->
  
    <q-footer bordered class="bg-white text-primary px-20 pt-12 pb-32 lg:max-w-[350px] lg:mx-auto">
      <q-item clickable v-ripple class="flex flex-col !p-0">
        <q-item-section
          class="flex flex-row justify-between items-center text-neutral-100 mt-4"
        >
          <p>Total</p>
          <p><span class="text-neutral-75 text-paragraph-4">R$</span> 136,50</p>
        </q-item-section>
  
        <q-item-section class="!ml-0">
          <OButton size="lg" primary type="submit" class="w-full mt-12 text">
            <span class="text-paragraph-3 !font-normal" @click="$emit('openModalPagamento')">
              Ir para Pagamento
            </span>
          </OButton>
        </q-item-section>
        
      </q-item>
    </q-footer>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import IconSquare from 'src/components/IconSquare/IconSquare.vue'
  import ButtonCounter from 'src/components/ButtonCounter/ButtonCounter.vue'
  import OButton from 'src/components/Button/OButton.vue'
  
  import coca from 'src/assets/img/coca.png'
  import strogonoff from 'src/assets/img/strogonofff.png'
  import ProductItemLandscape from 'src/components/Product/ProductItemLandscape.vue'
  import ItemLista from 'src/components/VisaoCliente/ItemLista.vue'
  
  
  function handleClick(id) {
    console.log(id)
  }
  
  const itemsProducts = [
    {
      id: 1,
      key: 1,
      title: 'Estrogonoff de frango com arroz e batata a dorê!',
      ingredients: 'Arroz, batata dorê e frango',
      price: 34.5,
      image: strogonoff,
    },
    {
      id: 2,
      key: 2,
      title: 'Coca-cola, 350ml',
      ingredients: '',
      price: 8.5,
      image: coca,
    },
  ]
  
  const slide = 'snap-start'
  </script>
  
  <style lang="sass">
  .item-container
    display: flex
    align-items: flex-start
    margin-top: 1rem
    margin-inline: .375rem
  
  .item-header
    display: flex
    gap: .75rem
    justify-content: space-between
    align-items: flex-start
  
  .addItems
    padding: 1.5rem
    text-align: center
  </style>
  