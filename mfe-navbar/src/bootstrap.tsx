import { createRoot } from 'react-dom/client';
import { Navbar } from './components';
import { NAVBAR_LINKS } from './constants/navbar-links';

const mount = (el: Element) => {
    const root = createRoot(el);
    root.render(<Navbar githubUrl={NAVBAR_LINKS.githubUrl} apiDocsUrl={NAVBAR_LINKS.apiDocsUrl} />);
};

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.getElementById('mfe-navbar-dev');
    if (devRoot) mount(devRoot);
}

export { mount };
