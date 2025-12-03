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