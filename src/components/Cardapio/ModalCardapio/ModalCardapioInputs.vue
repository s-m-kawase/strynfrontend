<!-- <template>
  <o-select
    v-model="categoria"
    :options="options"
    size="lg"
    behavior="menu"
    label="Categoria*"
    :clearable="true"
    class="bg-transparent"
    ref="select"
  ></o-select>
  <o-input
    class="w-full mt-32"
    label="Nome do prato*"
    size="lg"
    placeholder="Novo item ao cardápio"
    type="text"
    required
    name="nome_prato"
    counter
    maxlength="90"
    :value="itens_cardapio.nome"
  >
  </o-input>
  <o-input
    class="w-full mt-32"
    label="Descrição"
    size="lg"
    type="textarea"
    name="descricao_prato"
    placeholder="Descreva seu item"
    counter
    maxlength="90"
  ></o-input>
  <o-input
    class="w-full mt-32"
    label="Preço*"
    size="lg"
    placeholder="R$"
    type="text"
    required
    name="preco_prato"
    counter
    maxlength="1000"
  >
  </o-input>
  <o-input
    class="w-full mt-32"
    label="Código "
    size="lg"
    placeholder="Digite o código do item"
    type="text"
    required
    name="codigo_prato"
    counter
    maxlength="60"
  >
  </o-input>
</template>

<script setup>
import { ref } from 'vue'
import OInput from 'src/components/Input/OInput.vue'
import OSelect from 'src/components/Select/OSelect.vue'

const props = defineProps(['itens_cardapio'])

console.log(props.itens_cardapio)
</script> -->
