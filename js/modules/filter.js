/**
 * Project Category Filter Module
 */
(function() {
    function filterProjects(category) {
        const items = document.querySelectorAll('.project-item');
        const buttons = document.querySelectorAll('.filter-btn');

        buttons.forEach(btn => {
            const isActive = btn.dataset.category === category;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        items.forEach(item => {
            if (category === 'all' || item.dataset.type === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    function initFilter() {}

    window.filterProjects = filterProjects;
    window.initFilter = initFilter;
})();
