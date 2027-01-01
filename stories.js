// ========== THEME TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

function initTheme() {
    const savedTheme = localStorage.getItem('stories-theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        html.setAttribute('data-theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
    }
    updateIcon();
}

function updateIcon() {
    const current = html.getAttribute('data-theme');
    themeIcon.textContent = current === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('stories-theme', next);
    updateIcon();
});

initTheme();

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
