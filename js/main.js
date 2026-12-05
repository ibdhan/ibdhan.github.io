// Theme toggle: the initial theme is set in <head> (saved choice, else system preference).
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const button = document.querySelector('.theme-toggle');
    if (!button) return;

    const sync = () => button.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
    sync();

    button.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
        sync();
    });
});
