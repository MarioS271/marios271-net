var acc_color;

if (sessionStorage.getItem('marios271_remember_accent_color') != null) {
    acc_color = sessionStorage.getItem('marios271_saved_accent_color');
    sessionStorage.removeItem('marios271_remember_accent_color');
} else {
    let colors = ['#fd0041', '#09ab2fff', '#129fe2', '#e78000'];
    acc_color = colors[Math.floor(Math.random() * colors.length)];
}

document.documentElement.style.setProperty('--accent-color', acc_color);