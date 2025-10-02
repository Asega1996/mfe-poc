import { createApp } from 'vue'
import App from './app/App.vue'
import './assets/styles/global.scss';
import defaultStore, { AppStoreType } from './store';

const mount = (el: Element, store: AppStoreType) => {
    const app = createApp(App)

    app.provide('store', store);
    app.mount(el);

}

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.getElementById('dashboard-vue-dev')
    if (devRoot) mount(devRoot, defaultStore)
}

export { mount }