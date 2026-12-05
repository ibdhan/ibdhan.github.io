// Theme toggle: the initial theme is set in <head> (saved choice, else system preference).
document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const button = document.querySelector('.theme-toggle');
    if (!button) return;

    const barColor = document.querySelector('meta[name="theme-color"]');
    const sync = () => {
        const dark = root.getAttribute('data-theme') === 'dark';
        button.setAttribute('aria-pressed', String(dark));
        if (barColor) barColor.setAttribute('content', dark ? '#0D1110' : '#F7F8F6');
    };
    sync();

    button.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
        sync();
    });
});
