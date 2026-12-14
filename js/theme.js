const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
    const dark = theme !== 'light';
    document.body.classList.toggle('dark-mode', dark);
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

// Start at dusk unless the visitor has chosen daylight.
try {
    applyTheme(localStorage.getItem('theme'));
} catch {
    applyTheme('dark');
}

themeToggle.addEventListener('click', () => {
    const theme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    applyTheme(theme);
    try {
        localStorage.setItem('theme', theme);
    } catch {
        // The switch still works for this page when storage is unavailable.
    }
});
