
    (function () {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    // Fallback: Wenn IntersectionObserver fehlt, einfach alles sichtbar
    if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
}

    const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
    entry.target.classList.add('is-visible');
    obs.unobserve(entry.target); // nur einmal animieren
}
});
}, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -10% 0px'
});

    items.forEach(el => observer.observe(el));
})();

