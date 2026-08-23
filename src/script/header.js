document.querySelector('header').innerHTML = `
    <nav class="header-bar">
        <div id="header-branding-interaction" onclick="redirect('https://www.marios271.net/')"></div>
        <img id="header-logo" src="https://src.marios271.net/logo.png" alt="logo">
        <b id="header-branding">MarioS271</b>

        <ul class="header-links">
            <li class="header-link-item">&nbsp;<a class="link-accent-hoveronly" onclick="window.location.assign(accentUrl('https://ferrite.marios271.net'))">Ferrite</a>&nbsp;</li>
            <li class="header-link-item">&nbsp;<a class="link-accent-hoveronly" onclick="window.location.assign(accentUrl('https://hexkit.marios271.net'))">Hexkit</a>&nbsp;</li>
        </ul>
        <div class="hb-menu">
            <span class="hb-bar" id="hb-bar-1"></span>
            <span class="hb-bar" id="hb-bar-2"></span>
            <span class="hb-bar" id="hb-bar-3"></span>
        </div>
    </nav>
`;

var hb_menu = document.querySelector(".hb-menu");
var header_links = document.querySelector(".header-links");

hb_menu.addEventListener("click", () => {
    hb_menu.classList.toggle("active")
    header_links.classList.toggle("active")
});
document.querySelectorAll('.header-link-item').forEach(n => {
    n.addEventListener("click", () => {
        hb_menu.classList.remove("active")
        header_links.classList.remove("active")
    })
});
