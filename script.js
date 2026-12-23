// The Setting box: bigger text, remembered for the next visit.
(() => {
    const box = document.querySelector('.setting');
    const bigger = document.getElementById('bigger');
    const KEY = 'uts-bigger-text';

    const show = (on) => document.documentElement.classList.toggle('bigger', on);

    try { bigger.checked = localStorage.getItem(KEY) === '1'; } catch { /* saving is blocked */ }
    show(bigger.checked);

    bigger.addEventListener('change', () => {
        show(bigger.checked);
        try { localStorage.setItem(KEY, bigger.checked ? '1' : '0'); } catch { /* saving is blocked */ }
    });

    // close it with a click anywhere else, or with Escape
    document.addEventListener('click', (e) => { if (!box.contains(e.target)) box.open = false; });
    box.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !box.open) return;
        box.open = false;
        box.querySelector('summary').focus();
    });
})();
