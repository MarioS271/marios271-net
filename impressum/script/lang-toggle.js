(function () {
    let currentLang = 'de';

    const FLAGS = {
        de: { a: 'https://flagcdn.com/at.svg', b: 'https://flagcdn.com/de.svg' },
        en: { a: 'https://flagcdn.com/us.svg', b: 'https://flagcdn.com/gb.svg' },
    };

    function applyLang(lang) {
        document.querySelectorAll('.lang-de').forEach(el => el.hidden = lang !== 'de');
        document.querySelectorAll('.lang-en').forEach(el => el.hidden = lang !== 'en');

        const f = FLAGS[lang];
        document.getElementById('flag-half-a').src = f.a;
        document.getElementById('flag-half-b').src = f.b;

        currentLang = lang;
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('lang-toggle-btn').addEventListener('click', function () {
            applyLang(currentLang === 'de' ? 'en' : 'de');
        });
        applyLang(currentLang);
    });
})();
