import { mount } from 'svelte'
import './app.css'
import WaterLog from '../Water-log.svelte'

const app = mount(WaterLog, {
  target: document.getElementById('app'),
})

export default app
