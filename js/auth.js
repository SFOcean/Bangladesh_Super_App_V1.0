/**
 * Bangladesh 2.0 - Dummy Auth Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');

    // Test user for MVP
    const DUMMY_USER = {
        nid: '1234567890',
        password: 'password123',
        name: 'Shahriar Ferdous',
        photo: 'img/shahriar.png'
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nidInput = document.getElementById('nid').value;
            const passwordInput = document.getElementById('password').value;

            // Simple validation simulation
            if (nidInput === DUMMY_USER.nid && passwordInput === DUMMY_USER.password) {
                // Store "auth" state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userName', DUMMY_USER.name);

                // Redirect to dashboard
                window.location.href = '../index.html';
            } else {
                errorMsg.style.display = 'block';
                // Shake effect on form
                loginForm.style.animation = 'shake 0.5s ease-in-out';
                setTimeout(() => {
                    loginForm.style.animation = '';
                }, 500);
            }
        });
    }

    // Global UI Elements
    const elements = {
        userMenuBtn: document.getElementById('userMenuBtn'),
        userMenuOverlay: document.getElementById('userMenuOverlay'),
        closeMenuBtn: document.getElementById('closeMenuBtn'),
        greeting: document.getElementById('greetingText'),
        menuUserName: document.getElementById('menuUserName'),
        profileName: document.getElementById('profileName'),
        logoutBtn: document.getElementById('logoutBtn'),
        directLogoutBtn: document.getElementById('directLogoutBtn')
    };

    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName') || 'John Doe';

    // 1. Session UI Updates
    if (isLoggedIn) {
        if (elements.greeting) {
            const hr = new Date().getHours();
            const greet = hr < 12 ? 'Good Morning' : (hr < 17 ? 'Good Afternoon' : 'Good Evening');
            elements.greeting.textContent = `${greet}, ${userName}`;
        }
        if (elements.menuUserName) elements.menuUserName.textContent = userName;
        if (elements.profileName) elements.profileName.textContent = userName;
    }

    // 2. User Menu Modal Logic
    if (elements.userMenuBtn && elements.userMenuOverlay) {
        elements.userMenuBtn.addEventListener('click', () => {
            if (isLoggedIn) {
                elements.userMenuOverlay.classList.add('active');
            } else {
                // If not logged in, go to login page (adjust path if needed)
                const currentPath = window.location.pathname;
                const prefix = currentPath.includes('/auth/') ? '' : 'auth/';
                window.location.href = prefix + 'login.html';
            }
        });

        const closeMenu = () => elements.userMenuOverlay.classList.remove('active');
        if (elements.closeMenuBtn) elements.closeMenuBtn.addEventListener('click', closeMenu);
        elements.userMenuOverlay.addEventListener('click', (e) => {
            if (e.target === elements.userMenuOverlay) closeMenu();
        });
    }

    // 3. Logout Actions
    const logoutAction = () => {
        localStorage.clear();
        window.location.href = window.location.pathname.includes('/auth/') ? 'login.html' : 'auth/login.html';
    };

    if (elements.logoutBtn) elements.logoutBtn.addEventListener('click', logoutAction);
    if (elements.directLogoutBtn) elements.directLogoutBtn.addEventListener('click', logoutAction);
});

// Add shake animation through JS (simpler than CSS file for now)
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);
