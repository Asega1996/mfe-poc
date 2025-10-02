import store from './store';

const renderHost = async () => {
    const { mount: mountNavbar } = await import('mfe_navbar/Navbar');
    const { mount: mountDashboard } = await import('mfe_dashboard/Dashboard');

    const navbarEl = document.getElementById('navbar');
    const dashboardEl = document.getElementById('dashboard');

    if (navbarEl) mountNavbar(navbarEl, store);
    if (dashboardEl) mountDashboard(dashboardEl, store);
};

renderHost();