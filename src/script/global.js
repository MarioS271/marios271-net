[
    'https://src.marios271.net/script/header.js',
    'https://src.marios271.net/script/footer.js',
    'https://lib.marios271.net/constraint/prevent-image-dragging.js',
    'https://src.marios271.net/script/redirect.js',
].forEach(src => {
    const el = document.createElement('script');
    el.src = src;
    document.head.appendChild(el);
});

if (window.innerWidth <= 400)
    alert('This screen is too small to properly display this webpage.\nSorry. ☹️');
