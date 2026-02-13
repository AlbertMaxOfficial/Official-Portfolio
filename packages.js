document.addEventListener('DOMContentLoaded', () => {
    // =====================================================
    // LOAD PACKAGES FROM EXTERNAL JSON FILE
    // =====================================================
    let packagesData = [];

    // Show loading state
    const grid = document.getElementById('packagesGrid');
    grid.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
            <p style="color: var(--neon-purple);">LOADING PACKAGES...</p>
        </div>
    `;

    // Fetch packages from JSON file
    fetch('packages.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load packages');
            }
            return response.json();
        })
        .then(data => {
            packagesData = data.packages;
            renderPackages();
        })
        .catch(error => {
            console.error('Error loading packages:', error);
            grid.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #ff4444; margin-bottom: 1rem;"></i>
                    <p style="color: #ff4444; font-size: 1.2rem;">Failed to load packages</p>
                    <p style="color: var(--text-secondary); margin: 1rem 0;">${error.message}</p>
                    <button class="retry-btn" onclick="location.reload()">RETRY</button>
                </div>
            `;
        });

    // =====================================================
    // RENDER PACKAGES FUNCTION (DO NOT EDIT)
    // =====================================================
    function renderPackages() {
        const grid = document.getElementById('packagesGrid');
        grid.innerHTML = '';

        packagesData.forEach(pkg => {
            const card = document.createElement('div');
            card.className = `package-card ${pkg.featured ? 'featured' : ''}`;
            card.setAttribute('data-category', pkg.category);

            let featuresHTML = '';
            pkg.features.forEach(feature => {
                const icon = feature.enabled ? 'fa-check' : 'fa-times';
                const disabledClass = feature.enabled ? '' : 'disabled';
                featuresHTML += `
                    <li class="${disabledClass}">
                        <i class="fas ${icon}"></i> ${feature.text}
                    </li>
                `;
            });

            const featuredBadgeHTML = pkg.featuredBadge ?
                `<span class="featured-badge">${pkg.featuredBadge}</span>` : '';

            card.innerHTML = `
                ${featuredBadgeHTML}
                <span class="package-category">${pkg.categoryDisplay}</span>
                <div class="package-icon"><i class="fas ${pkg.icon}"></i></div>
                <h3 class="package-name">${pkg.name}</h3>
                <div class="package-price">${pkg.price} <span>${pkg.priceTerm}</span></div>
                <p class="package-description">${pkg.description}</p>
                <ul class="package-features">
                    ${featuresHTML}
                </ul>
            `;

            grid.appendChild(card);
        });

        // Re-attach filter functionality after rendering
        updateFilterFunctionality();
    }

    // =====================================================
    // FILTER FUNCTIONALITY
    // =====================================================
    function updateFilterFunctionality() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const packageCards = document.querySelectorAll('.package-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                packageCards.forEach(card => {
                    if (filterValue === 'all') {
                        card.style.display = 'flex';
                    } else {
                        const cardCategory = card.getAttribute('data-category');
                        if (cardCategory === filterValue) {
                            card.style.display = 'flex';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    // =====================================================
    // BACK TO TOP
    // =====================================================
    const topBtn = document.getElementById('backToTop');
    if (topBtn) {
        topBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});