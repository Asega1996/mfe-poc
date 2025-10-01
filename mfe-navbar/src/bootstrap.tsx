import { createRoot } from 'react-dom/client';
import Navbar from './components/Navbar';

const mount = (el: Element) => {
    const root = createRoot(el);
    root.render(<Navbar />);
};

if (process.env.NODE_ENV === 'development') {
    const devRoot = document.getElementById('mfe-navbar-dev');
    if (devRoot) mount(devRoot);
}

export { mount };
