/**
 * Bangladesh 2.0 - Core App Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Greeting based on time of day
    const setGreeting = () => {
        const greetingText = document.getElementById('greetingText');
        if (!greetingText) return;

        const hour = new Date().getHours();
        let greeting = 'Good Evening';

        if (hour >= 5 && hour < 12) {
            greeting = 'Good Morning';
        } else if (hour >= 12 && hour < 17) {
            greeting = 'Good Afternoon';
        }

        // Add user name if we had auth, using generic 'Citizen' for now
        greetingText.textContent = `${greeting}, Citizen`;
    };

    setGreeting();

    // 2. Prevent default on MVP placeholder links
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Check if it's pointing to a real URL or javascript:void(0)/#
            const href = card.getAttribute('href');
            if (!href || href === '#' || href.includes('javascript:void')) {
                e.preventDefault();
                // Optional: Show a subtle toast or visual feedback
                const serviceName = card.querySelector('h4').textContent;
                console.log(`Navigating to: ${serviceName} journey (Upcoming feature)`);

                // Temporary visual feedback - a small scale effect
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
            }
        });
    });

    // 3. Simple Search Filtering (MVP)
    const searchInput = document.getElementById('serviceSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const categories = document.querySelectorAll('.service-category');

            categories.forEach(category => {
                let hasVisibleCards = false;
                const cards = category.querySelectorAll('.service-card');

                cards.forEach(card => {
                    const title = card.querySelector('h4').textContent.toLowerCase();
                    const desc = card.querySelector('p').textContent.toLowerCase();
                    const categoryName = category.querySelector('h3').textContent.toLowerCase();

                    // Search by title, description, or the category it belongs to
                    if (title.includes(term) || desc.includes(term) || categoryName.includes(term)) {
                        card.style.display = 'flex';
                        hasVisibleCards = true;
                    } else {
                        card.style.display = 'none';
                    }
                });

                // Hide entire category if no cards match
                if (hasVisibleCards) {
                    category.style.display = 'block';
                } else {
                    category.style.display = 'none';
                }
            });
        });
    }

    // 4. Bottom Nav Interaction (Highlight current active state)
    const navItems = document.querySelectorAll('.nav-item:not(.scanner-btn)');
    navItems.forEach(item => {
        // Only set active class visually if we are already on that page link
        // Otherwise, let the browser handle the actual redirect.
        const currentPath = window.location.pathname;
        const targetHref = item.getAttribute('href');

        if (targetHref && currentPath.includes(targetHref)) {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        }
    });
});
