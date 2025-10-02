import { createRoot } from 'react-dom/client';
import { Navbar } from './components';
import { NAVBAR_LINKS } from './constants/navbar-links';
import defaultStore, { AppStoreType } from './store';
import { Provider } from 'react-redux';

const mount = (el: Element, store: AppStoreType = defaultStore) => {
    const root = createRoot(el);
    root.render(
        <Provider store={store}>
            <Navbar githubUrl={NAVBAR_LINKS.githubUrl} apiDocsUrl={NAVBAR_LINKS.apiDocsUrl} />
        </Provider>);
};

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.getElementById('mfe-navbar-dev');
    if (devRoot) mount(devRoot);
}

export { mount };
