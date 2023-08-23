<template>
  <div class="card-status-pedido">
    <div class="card-status-pedido-header">
      <p
        class="text-neutral-75 text-paragraph-4"
        v-if="status_pedido_obj.dados_horario"
      >
        Tempo estimado
      </p>
      <p
        class="text-paragraph-8"
        v-if="!status_pedido_obj.dados_horario"
        :style="`color: rgba(var(--${status_pedido_obj.cor_texto}),1)`"
      >
        {{ status_pedido_obj.texto }}
      </p>

      <q-icon
        v-if="status_pedido_obj.icone"
        size="1.5rem"
        :name="`svguse:/icons.svg#${status_pedido_obj.icone}`"
        class="ml-auto"
      ></q-icon>
    </div>
    <div class="card-status-pedido-content">

      <p
        class="text-neutral-80 text-paragraph-1 mt-4 inline-flex items-center"
        v-if="status_pedido_obj.dados_horario"
      >


      {{status_pedido_obj.dados_horario.tempo_estimado_horas}}

      </p>
      <q-linear-progress
      :indeterminate="status_pedido_obj.indeterminate"
        :color="status_pedido_obj.cor_barra"
        class="rounded-md mt-12"
        :value="status_pedido_obj.indeterminate ? null : 1"
      />
      <OButton
        size="md"
        secondary
        type="button"
        class="w-full mt-12"
        :to="{name: 'cardapio-cliente',  params: $route.params }" 
      >
        <span class="text-paragraph-3 !font-normal">
          Ver cardápio completo
        </span>
      </OButton>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted, onMounted } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import { setCssVar } from 'quasar'
import { addMinutes, format, parse } from 'date-fns'

const progressoIntervalo = ref(null)



const props = defineProps({
  status_pedido: {
    type: String,
    required: true,
  },
  horario_pedido: {
    type: String,
  },
  tempo_estimado: {
    type: String,
  },
  tempo_estimado_restaurante_formatado:{
    type: Number,
  },
  tempo_limite: {
    type: String,
  },
  horario_atualizacao:{
    type: String,
  }

})

const status_pedido_obj = ref({
  icone: '',
  horario: '',
  dados_horario: {
    horario_pedido: '',
    tempo_estimado: '',
    tempo_estimado_minutos: 0,
  },
  texto: '',
  cor_texto: '',
  cor_barra: '',
  indeterminate: false,
})


const progress = ref(null)



function converterHoraParaMinutos(tempoString) {
  const tempoArray = tempoString.split(':')

  const horas = parseInt(tempoArray[0], 10)
  const minutos = parseInt(tempoArray[1], 10)
  const segundos = parseInt(tempoArray[2], 10)

  const minutosTotais = horas * 60 + minutos

  return minutosTotais
}

const estimativaLimite = computed(() => {
  const horario_atualizacao = new Date(props.horario_atualizacao)
  const tempo_limite =  converterHoraParaMinutos(props.tempo_limite)

  const estimatedDate = addMinutes( horario_atualizacao, tempo_limite);
  const estimatedMinutes = format(estimatedDate, 'HH:mm')


  return estimatedMinutes
})

watch(
  () => props.status_pedido,
  (v) => {
    if (
      props.status_pedido === 'Em preparo' ||
      props.status_pedido === 'Aguardando Preparo' 
    ) {
      status_pedido_obj.value = {
        icone: 'icon-clock',
        dados_horario: {
          horario_pedido: props.horario_pedido,
          tempo_estimado: props.tempo_estimado,
          tempo_estimado_minutos: props.tempo_estimado_restaurante_formatado,
          tempo_estimado_horas: estimativaLimite
        },
        texto: 'Seu pedido está sendo preparado',
        cor_texto: 'text-neutral-75',
        cor_barra: '',
        indeterminate: true,
      }
    } else if (props.status_pedido === 'Aguardando Pagamento Mesa') {
      status_pedido_obj.value = {
        icone: '',
        dados_horario: null,
        texto: 'Aguarde o garçom para realizar o pagamento',
        cor_texto: 'cor-aguardando-pagamento-mesa',
        cor_barra: 'orange-status',
        indeterminate: true,
      
      }
    } else if (props.status_pedido === 'Pago') {
      status_pedido_obj.value = {
        icone: '',
        dados_horario: null,
        texto: 'Aguarde o restaurante aceitar seu pedido.',
        cor_texto: 'cor-aguardando-pagamento-mesa',
        cor_barra: 'orange-status',
        indeterminate: false,
      
      }
    }
    
    else if (props.status_pedido === 'Concluído') {
      return 'icon-check'
    } else if (props.status_pedido === 'Cancelado' || props.status_pedido === 'Estornado') {
      status_pedido_obj.value = {
        icone: 'icon-cancel',
        dados_horario: null,
        texto:
          'Seu pedido foi cancelado, o estorno do seu pagamento será realizado.',
        cor_texto: 'cor-status-cancelado',
        cor_barra: 'cancelado-status',
        indeterminate: false,
      }
    }
  },
  {
    immediate: true,
  }
)



</script>

<style scoped lang="sass">

.bg-orange-status
  background : #a2aa33 !important

.text-orange-status
  color: rgba(var(--cor-aguardando-pagamento-mesa), 1)

.text-cancelado-status
  color: rgba(var(--cor-status-cancelado),1)



.card-status-pedido
  display: flex
  flex-direction: column
  padding: .75rem
  background: #fff
  border: 1px solid rgba(var(--neutral-30), 1)
  border-radius: .375rem
  &-header
    display: flex
    justify-content: space-between
    align-items: center
</style>
