const DEFAULT_PATH = './components/navbar.html';

export function loadNavbar(path = DEFAULT_PATH) {
    fetch(path)
    .then(response => response.text())
    .then(data => {
        document.querySelector('nav').innerHTML = data;

        const message = document.querySelector('#message');
        message.innerHTML = document.title.split('|')[0];
    })
    .catch(error => console.error('Error loading the navigation bar:', error));
}