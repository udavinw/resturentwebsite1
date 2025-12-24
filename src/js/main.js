document.addEventListener('DOMContentLoaded', () => {

    // Component Loader Function
    async function loadComponent(placeholderId, componentPath, callback) {
        try {
            const response = await fetch(componentPath);
            if (!response.ok) throw new Error(`Failed to load ${componentPath}`);
            const html = await response.text();
            document.getElementById(placeholderId).innerHTML = html;
            if (callback) callback();
        } catch (error) {
            console.error(error);
            const placeholder = document.getElementById(placeholderId);
            if (placeholder) {
                placeholder.innerHTML = `
                    <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-center" role="alert">
                        <strong class="font-bold">Component Load Error!</strong>
                        <span class="block sm:inline">Could not load ${componentPath}. If you are opening this file directly (file://), please run a local server (e.g., 'python -m http.server').</span>
                    </div>
                `;
            }
        }
    }

    // Load Footer
    loadComponent('footer-placeholder', './src/components/footer.html');

    // Load Navbar
    loadComponent('navbar-placeholder', './src/components/navbar.html', () => {
        // Navbar Loaded Callback

        // 1. Mobile Menu Logic
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // 2. Highlight Active Link
        const currentPage = window.location.pathname.split("/").pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage || (currentPage === 'index.html' && linkHref === './') || (currentPage === '' && linkHref === 'index.html')) {
                link.classList.add('text-primary');
                link.classList.remove('text-white/80', 'text-white');
                // Also add specific active styling if needed (e.g. underline width)
                const underline = link.querySelector('span');
                if (underline) {
                    underline.classList.remove('w-0', 'left-1/2');
                    underline.classList.add('w-full', 'left-0');
                }
            }
        });

        // 3. Navbar Scroll / Initial State Logic
        const navbar = document.getElementById('navbar');
        const isHomePage = currentPage === 'index.html' || currentPage === '';

        // If not home page, set to glass/solid immediately
        if (!isHomePage) {
            navbar.classList.add('glass-nav', 'py-2');
            navbar.classList.remove('py-4');
        } else {
            // Home page scroll listener
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('glass-nav', 'py-2');
                    navbar.classList.remove('py-4');
                } else {
                    navbar.classList.remove('glass-nav', 'py-2');
                    navbar.classList.add('py-4');
                }
            });
        }
    });

    // 4. Menu Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class
                filterBtns.forEach(b => {
                    b.classList.remove('text-primary', 'border-primary');
                    b.classList.add('text-gray-500', 'border-transparent');
                });
                // Add active class
                btn.classList.remove('text-gray-500', 'border-transparent');
                btn.classList.add('text-primary', 'border-primary');

                const filterValue = btn.getAttribute('data-filter');

                menuItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                        item.classList.add('fade-in-up'); // Re-trigger animation if possible or just show
                        setTimeout(() => item.classList.add('opacity-100', 'translate-y-0'), 10);
                    } else {
                        item.classList.add('hidden');
                        item.classList.remove('opacity-100', 'translate-y-0');
                    }
                });
            });
        });
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
                // observer.unobserve(entry.target); // Keep observing for re-entry effects if desired, or unobserve
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        el.classList.add('transition-all', 'duration-700', 'ease-out', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });
});
