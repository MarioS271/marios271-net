function redirect(page, save_acc_col = true) {
    if (save_acc_col) {
        sessionStorage.setItem("marios271_remember_accent_color", true);
        sessionStorage.setItem("marios271_saved_accent_color", acc_color);
    }
    window.location.assign(page);
}