const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

function updateNavbar() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
}
updateNavbar();
window.addEventListener('scroll', updateNavbar, { passive: true });

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => {
    const open = !navLinks.classList.contains('open');
    setMenu(open);
    if (open) navLinks.querySelector('a').focus();
});

document.addEventListener('click', event => {
    if (!menuBtn.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
    if (!navbar.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
    }
});
window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
