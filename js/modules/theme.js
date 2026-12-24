/**
 * Theme (Color Scheme) Module
 * Follows OS preference by default; persists explicit override only when different from OS.
 */
(function() {
    const STORAGE_KEY = 'color-scheme';
    let memoryScheme = null;

    function getSystemScheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function getStoredScheme() {
        try {
            const value = localStorage.getItem(STORAGE_KEY);
            return value === 'light' || value === 'dark' ? value : null;
        } catch (err) {
            return memoryScheme;
        }
    }

    function applyScheme(scheme) {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (!meta) return;
        meta.content = (scheme === 'light' || scheme === 'dark') ? scheme : 'light dark';
    }

    function toggleTheme() {
        const system = getSystemScheme();
        const current = getStoredScheme() || system;
        const target = current === 'dark' ? 'light' : 'dark';

        if (target === system) {
            memoryScheme = null;
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (err) {}
            applyScheme(null);
        } else {
            memoryScheme = target;
            try {
                localStorage.setItem(STORAGE_KEY, target);
            } catch (err) {}
            applyScheme(target);
        }
    }

    function initTheme() {
        memoryScheme = getStoredScheme();
        applyScheme(memoryScheme);

        window.addEventListener('storage', (e) => {
            if (e.key === STORAGE_KEY || e.key === null) {
                memoryScheme = getStoredScheme();
                applyScheme(memoryScheme);
            }
        });
    }

    window.toggleTheme = toggleTheme;
    window.initTheme = initTheme;
})();
