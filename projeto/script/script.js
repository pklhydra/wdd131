const ultimamod = document.querySelector('#ultimamod');
const direitos = document.querySelector('#direitos');

if (direitos) {
    direitos.textContent = '© Tofano Transportes ' + new Date().getFullYear() + ' - Todos os direitos reservados';
};

if (ultimamod) {
    ultimamod.textContent = 'Última modificação ' + document.lastModified;
};

const menuBtn = document.querySelector('#menu-btn');
const headerNav = document.querySelector('#header-nav');

if (menuBtn && headerNav) {
    const setMenuOpen = (isOpen) => {
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        headerNav.classList.toggle('is-open', isOpen);
    };

    menuBtn.addEventListener('click', () => {
        const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
    });

    headerNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 675) {
            setMenuOpen(false);
        }
    });
}