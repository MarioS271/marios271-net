[
    '../src/script/header.js',
    '../src/script/footer.js',
    'https://lib.marios271.net/constraint/prevent-image-dragging.js',
    '../src/script/redirect.js',
].forEach(src => {
    const el = document.createElement('script');
    el.src = src;
    document.head.appendChild(el);
});

if (window.innerWidth <= 400)
    alert('This screen is too small to properly display this webpage.\nSorry. ☹️');
