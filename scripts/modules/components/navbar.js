const DEFAULT_COMPONENT_PATH = 'components/navbar.html';
const DEFAULT_SELECTOR = 'nav';

export function loadNavbar(selector = DEFAULT_SELECTOR) {
    let depth = window.location.pathname.split('/').length - 3;
    let prefix = '../'.repeat(depth);
    let url = prefix + DEFAULT_COMPONENT_PATH;

    fetch(url)
    .then(response => {
        if (!response.ok) throw new Error(`Failed to load ${url}`);
        return response.text();
    })
    .then(data => {
        document.querySelector(selector).innerHTML = data;

        setupNavbar();
    })
    .catch(error => console.error('Error loading the navigation bar:', error));
}



function setupNavbar() {
    const nav = document.querySelector('nav');

    const btnToggleMobile = document.querySelector('#toggle-mobile');
    const btnLanguageSelector = document.querySelector('#language-selector');

    const pageMotd = document.querySelector('#page-motd');

    pageMotd.innerHTML = nav.dataset.motd;
}