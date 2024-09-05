import { NotifyAlert } from 'boot/Notify'
import ModalInteraction from 'components/ModaisVisaoAdm/ModalInteraction.vue'
import ModalConfirm from 'components/ModaisVisaoCliente/ModalConfirm.vue'
import gsap from 'gsap/dist/gsap'
import { Notify, date } from 'quasar'
export default {
  URLSearch: new URLSearchParams(window.location.search),
  BASE: new URL(window.location.origin),

  debounce: (time, fn, name) => {
    return (...args) => {
      clearTimeout(window[name])
      window[name] = setTimeout(() => {
        fn(...args)
      }, time)
    }
  },

  enableDragScroll: (removeEvents) => (e, options) => {
    const domElement = e.currentTarget
    const target = e.target
    const offset = { x: 0, y: 0 }
    const startPos = { x: 0, y: 0 }

    const onMouseMove = (e) => {
      // console.log('onMouseMove')
      if (removeEvents.value) {
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
      }

      domElement.scrollLeft = offset.x + startPos.x - e.clientX
      domElement.scrollTop = offset.y + startPos.y - e.clientY
      return false
    }

    const onMouseUp = (e) => {
      // console.log('onMouseUp')
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)

      return false
    }

    const onMouseDown = (e) => {
      // console.log('onMouseDown')
      removeEvents.value = false
      if (e.button !== 0 || options?.fxIgnore(e)) return

      startPos.x = e.clientX
      startPos.y = e.clientY
      offset.x = domElement.scrollLeft
      offset.y = domElement.scrollTop

      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)

      return false
    }

    domElement.addEventListener('mousedown', onMouseDown)
  },

  generateRange: (totalElementos, modelo) => {
    return Array.from({ length: totalElementos }, (_, i) =>
      modelo(i, totalElementos)
    )
  },

  modelo1: (i, totalElementos) => ({
    id: totalElementos + i,
    nome: 'usuario' + i,
    tags: [
      {
        nome: 'Front End',
        cor: '--alert-warning',
      },
      {
        nome: 'Back End',
        cor: '--alert-error',
      },
    ],
  }),

  // Atualiza o height de acordo com a quantidade de filhos + gap
  setHeightInCol: () => {
    document.querySelectorAll('.cards-wrapper').forEach((i) => {
      const filhos = [...i.querySelectorAll('.kanban-card')]
      const gap = filhos.length * 7
      const height = filhos.reduce((acc, children) => {
        acc += children.getBoundingClientRect().height
        return acc
      }, 0)

      const heightWithGap = (height + gap + 16).toFixed(0)
      gsap.to(i, {
        height: heightWithGap,
        duration: 0.5,
        ease: 'power1',
      })
    })
  },

  toDataURL(url, callback) {
    const xhr = new XMLHttpRequest()
    xhr.onload = function () {
      const reader = new FileReader()
      reader.onloadend = function () {
        callback(reader.result)
      }
      reader.readAsDataURL(xhr.response)
    }
    xhr.open('GET', url)
    xhr.responseType = 'blob'
    xhr.send()
  },

  FMoney(value, opt) {
    if (!value) return '-'
    return new Intl.NumberFormat('pt-br', {
      style: 'decimal',
      minimumFractionDigits: 2,
      ...opt,
    })
      .format(value)
      .replace(',00', '')
  },

  FData(value, format = 'DD/MM/YYYY') {
    if (date.isValid(value)) {
      const dataFormatted = value.length > 10 ? value : value.replace('-', '/')
      const data = date.formatDate(dataFormatted, format, {
        days: [
          'Domingo',
          'Segunda',
          'Terça',
          'Quarta',
          'Quinta',
          'Sexta',
          'Sábado',
        ],
      })
      return data
    } else {
      return '-'
    }
  },

  FDataAndTime(value) {
    if (date.isValid(value)) {
      const dataFormatted = value.length > 10 ? value : value.replace('-', '/')
      const data = date.formatDate(dataFormatted, 'DD MMMM')
      const time = date.formatDate(dataFormatted, 'HH[h] mm[m]')
      return `${data} às ${time}`
    } else {
      return '-'
    }
  },

  printErrors(errors) {
    Object.entries(errors).map(([col, valueArr]) => {
      console.log('COL', col, 'value', valueArr)
      valueArr.forEach((value) => {
        Notify.create({
          type: 'error',
          icon: '',
          iconColor: '#fff',
          message: `${String(col).toUpperCase()}: ${value}`,
          position: 'top-right',
          timeout: 2000,
          html: true,
        })
      })
      return { [col]: valueArr }
    })
  },

  getRandomInt(min, max) {
    min = Math.ceil(min)
    max = Math.floor(max)
    return Math.floor(Math.random() * (max - min + 1)) + min
  },

  /**
   * @summary Converte o horário de entrega do pedido para minutos
   * @param {String} tempoString
   * @returns {Number} minutosTotais
   */

  converterHoraParaMinutos(tempoString) {
    if (!tempoString) return 0
    const tempoArray = tempoString.split(':')

    const horas = parseInt(tempoArray[0], 10)
    const minutos = parseInt(tempoArray[1], 10)
    const segundos = parseInt(tempoArray[2], 10)

    const minutosTotais = horas * 60 + minutos

    return minutosTotais
  },

  currencyIntlNotPrefix: (v) => {
    const value = v
    return new Intl.NumberFormat('pt', { style: 'currency', currency: 'BRL' })
      .format(v)
      .replace('R$', '')
  },

  notificationSound: () => {
    const audio = new Audio()
    audio.src = 'sons/som.mp3'
    function playSound() {
      audio.play()
    }
    function openModalInteraction($q) {
      $q.dialog({ component: ModalInteraction })
    }

    return {
      playSound,
      openModalInteraction,
    }
  },
}
