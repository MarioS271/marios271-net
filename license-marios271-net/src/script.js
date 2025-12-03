document.getElementById("currentYear").textContent = new Date().getFullYear();

function set_button(btn, text) {
    btn.style.width = "100px";
    setTimeout(() => {
        btn.innerHTML = text;
    }, 100);
}
function reset_button(btn) {
    btn.innerHTML = "<span class=\"material-symbols-outlined\">content_copy</span>";
    btn.style.width = "50px";
}

function copy_text() {
    const btn = document.getElementById("copy-btn");

    navigator.clipboard.writeText(LICENSE_COPY_TEXT)
        .then(() => {
            set_button(btn, "Copied!");
            setTimeout(() => {
                reset_button(btn);
            }, 2000);
        })
        .catch(err => {
            set_button(btn, "Error");
            setTimeout(() => {
                reset_button(btn);
            }, 2000);
        });
}