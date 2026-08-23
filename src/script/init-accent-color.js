var acc_color;
const _hk_colors = ['#fd0041', '#09ab2fff', '#129fe2', '#e78000'];
const _hk_param = new URLSearchParams(window.location.search).get('accent');

if (_hk_param && _hk_colors.includes(_hk_param)) {
    acc_color = _hk_param;
    const _hk_p = new URLSearchParams(window.location.search);
    _hk_p.delete('accent');
    const _hk_q = _hk_p.toString();
    history.replaceState(null, '', window.location.pathname + (_hk_q ? '?' + _hk_q : ''));
} else {
    const _hk_last = localStorage.getItem('marios271_last_accent');
    const _hk_pool = _hk_last ? _hk_colors.filter(c => c !== _hk_last) : _hk_colors;
    acc_color = _hk_pool[Math.floor(Math.random() * _hk_pool.length)];
}

localStorage.setItem('marios271_last_accent', acc_color);
document.documentElement.style.setProperty('--accent-color', acc_color);

function accentUrl(url) {
    return url + (url.includes('?') ? '&' : '?') + 'accent=' + encodeURIComponent(acc_color);
}
