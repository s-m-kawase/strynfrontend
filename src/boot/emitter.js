
import { EventBus } from 'quasar'

const Emitter = new EventBus()

window.$emitter = Emitter
export default Emitter
