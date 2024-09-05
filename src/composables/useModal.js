import { computed, onMounted, ref, watch } from 'vue'
import useUrlParams from './useUrlParams'
import { de } from 'date-fns/locale'

//
export default function useModal() {
  const { hasSearchParam, getSearchParam, setSearchParam, deleteSearchParam } =
    useUrlParams()

  const state = ref({
    id: null,
    name: '',
    open: false,
    data: {},
    action: '12',
    header: {
      title: '',
      subtitle: '',
    },
  })

  const isOpen = computed(() => state.value.open)
  const haveName = computed(() => state.value.name)

  // const haveLogin = computed(() => state.value.action)

  // const haveRegister = computed(() => state.value.action)

  async function open(obj, callback) {
    if (callback) await callback()

    setState({
      open: true,
      ...obj,
    })

  }

  function close(obj) {
    setState({
      open: false,
      id: null,
      ...obj,
    })
    console.log('fechou')
  }

  function setState(obj) {
    state.value = {
      ...state.value,
      ...obj,
    }
  }

  watch(
    () => state.value.open,
    (isOpen) => {

      console.log(state.value.name)

      isOpen && haveName.value
        ? setSearchParam(state.value.name, state.value.id)
        : deleteSearchParam(state.value.name)
      // if (
      //   isOpen &&
      //   haveName.value &&
      //   haveName.value !== 'login' &&
      //   haveName.value !== 'register'
      //   && haveName.value !== 'recoveryPassword'
        
      // ) {
      //   setSearchParam(state.value.name, state.value.id)
      // } else if (isOpen && state.value.name === 'login') {
      //   setSearchParam(state.value.name, true)
      //   deleteSearchParam('register')
      // } else if (isOpen && state.value.name === 'register') {
      //   setSearchParam(state.value.name, true)
      //   deleteSearchParam('login')
      // } else if(isOpen && state.value.name === 'recoveryPassword') {
      //   setSearchParam(state.value.name, true)
      //   deleteSearchParam('login')
      // } else {
      //   deleteSearchParam(state.value.name)
      // }
    }
  )

  onMounted(() => {
    if (!haveName.value) return
    if (hasSearchParam(state.value.name)) {
      open({ id: getSearchParam(state.value.name) })
    }
  })

  return { state, isOpen, open, close, setState }
}
