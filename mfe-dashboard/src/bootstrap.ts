import { createApp } from 'vue'
import App from './app/App.vue'
import './assets/styles/global.scss';

const mount = (el: Element) => {
    createApp(App).mount(el)
}

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.getElementById('dashboard-vue-dev')
    if (devRoot) mount(devRoot)
}

export { mount }