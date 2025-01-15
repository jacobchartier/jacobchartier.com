const DEFAULT_PATH = './components/footer.html';

export function loadFooter(path = DEFAULT_PATH) {
    fetch(path)
    .then(response => response.text())
    .then(data => {
        document.querySelector('footer').innerHTML = data;
    })
    .catch(error => console.error('Error loading the footer:', error));
}