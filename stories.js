// ========== MOBILMENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenuOpen(open) {
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('active', open);
}

hamburger.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('active'));
});

navLinks.addEventListener('click', () => setMenuOpen(false));

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenuOpen(false);
        hamburger.focus();
    }
});
