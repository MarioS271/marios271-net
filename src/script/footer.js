document.querySelector('footer').innerHTML = `
    <div class="footer-content">
        <a class="link-accent-hoveronly" href="https://impressum.marios271.net">Impressum</a>
        <span>&copy; MarioS271 <span id="currentYear"></span></span>
        <span>Licensed under the GPL-3.0-only</span>
    </div>
`;
document.getElementById('currentYear').textContent = new Date().getFullYear();
