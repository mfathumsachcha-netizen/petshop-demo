document.addEventListener('DOMContentLoaded', () => {

    // --- Helper for Notifications ---
    const notificationModal = document.getElementById('notification-modal');
    const notificationTitle = document.getElementById('notification-title');
    const notificationMessage = document.getElementById('notification-message');
    const notificationIcon = document.getElementById('notification-icon');
    const closeNotificationBtn = document.getElementById('close-notification');

    function showNotification(title, message, type = 'success') {
        if (!notificationModal) return;
        notificationTitle.textContent = title;
        notificationMessage.textContent = message;
        
        if (type === 'success') {
             notificationIcon.innerHTML = "<i class='bx bx-check-circle' style='color: var(--secondary);'></i>";
        } else if (type === 'error') {
             notificationIcon.innerHTML = "<i class='bx bx-error-circle' style='color: red;'></i>";
        } else {
             notificationIcon.innerHTML = "<i class='bx bx-info-circle' style='color: var(--primary);'></i>";
        }

        notificationModal.style.display = 'flex';
    }

    if (closeNotificationBtn) {
        closeNotificationBtn.addEventListener('click', () => {
            notificationModal.style.display = 'none';
        });
    }

    // Close on outside click for notification
    if (notificationModal) {
         notificationModal.addEventListener('click', (e) => {
            if (e.target === notificationModal) {
                notificationModal.style.display = 'none';
            }
        });
    }


    /* Mobile Navigation Logic */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between 'menu' and 'x'
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.replace('bx-menu', 'bx-x');
            } else {
                icon.classList.replace('bx-x', 'bx-menu');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) icon.classList.replace('bx-x', 'bx-menu');
        });
    });

    /* Cart Functionality Simulation */
    const cartBtns = document.querySelectorAll('.add-to-cart');
    const cartCount = document.getElementById('cart-count');
    let count = 0;

    cartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Prevent default anchor behavior
            e.preventDefault();
            e.stopPropagation();

            // Simple visual feedback
            const originalContent = this.innerHTML;
            
            this.innerHTML = "<i class='bx bx-check'></i>";
            this.style.background = "var(--secondary)";
            this.style.color = "white";
            this.style.transform = "scale(1.1)";
            
            // Increment logic
            count++;
            cartCount.textContent = count;
            cartCount.style.transform = "scale(1.5)";
            
            // Revert animation
            setTimeout(() => {
                cartCount.style.transform = "scale(1)";
            }, 200);

            // Reset button
            setTimeout(() => {
                this.innerHTML = originalContent; // Restore icon
                this.style.background = "";
                this.style.color = "";
                this.style.transform = "scale(1)";
            }, 1500);
        });
    });

    /* Navbar Scroll Effect */
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(255, 255, 255, 0.95)";
            navbar.style.boxShadow = "var(--shadow-md)";
        } else {
            navbar.style.background = "var(--glass-bg)";
            navbar.style.boxShadow = "none";
        }
    });

    /* Search Functionality */
    const searchTrigger = document.querySelector('a[title="Search"]');
    const searchOverlay = document.getElementById('search-overlay');
    const searchInput = document.getElementById('search-input');
    const closeSearch = document.getElementById('close-search');
    const productCards = document.querySelectorAll('.product-card');

    if (searchTrigger && searchOverlay) {
        searchTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            searchOverlay.style.display = 'flex';
            searchInput.focus();
        });

        closeSearch.addEventListener('click', () => {
            searchOverlay.style.display = 'none';
            searchInput.value = ''; // Reset search
            filterProducts(''); // Show all products
        });

        // Close on outside click
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.style.display = 'none';
            }
        });

        // Filter Logic
        searchInput.addEventListener('input', (e) => {
            filterProducts(e.target.value);
        });
    }

    function filterProducts(query) {
        const searchTerm = query.toLowerCase();
        
        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const category = card.querySelector('.product-category').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || category.includes(searchTerm)) {
                card.style.display = 'block';
                // Animation for reappearing items
                card.style.animation = 'zoomIn 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    /* Contact Functionality */
    const contactLinks = document.querySelectorAll('a[href="#contact"]');
    const contactModal = document.getElementById('contact-modal');
    const closeContact = document.getElementById('close-contact');
    const contactForm = document.getElementById('contact-form');

    if (contactModal) {
        contactLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                contactModal.style.display = 'flex';
            });
        });

        closeContact.addEventListener('click', () => {
            contactModal.style.display = 'none';
        });

        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.style.display = 'none';
            }
        });

        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simulate sending
                const originalBtnText = contactForm.querySelector('button').innerHTML;
                contactForm.querySelector('button').innerHTML = "Sending...";
                
                setTimeout(() => {
                    contactForm.reset();
                    contactModal.style.display = 'none';
                    contactForm.querySelector('button').innerHTML = originalBtnText;
                    
                    showNotification('Message Sent!', 'We will get back to you shortly.', 'success');
                }, 1000);
            });
        }
    }

    /* Smooth Scroll for Other Links */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            
            // Skip contact links and services link (sometimes handled separately) as they are handled above or just anchor
            if (targetId === '#contact' || targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /* Login Functionality (Demo Message) */
    const loginLink = document.querySelector('a[title="Login"]');

    if (loginLink) {
        loginLink.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Demo Mode', 'This feature is functionality is limited in this demo.', 'info');
        });
    }

    /* Unused Modal Handlers (kept if needed later) */
    const loginModal = document.getElementById('login-modal');
    const closeLogin = document.getElementById('close-login');
    const loginForm = document.getElementById('login-form');

    if (loginModal) {
        if(closeLogin) {
            closeLogin.addEventListener('click', () => {
                loginModal.style.display = 'none';
            });
        }

        loginModal.addEventListener('click', (e) => {
             if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });

        if(loginForm) {
             loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                loginModal.style.display = 'none';
                loginForm.reset();
                showNotification('Welcome Back!', 'Successfully logged in (Demo).', 'success');
            });
        }
    }


    /* Subscribe Functionality (Notification) */
    const subscribeBtn = document.querySelector('#services button'); 
    const subscribeInput = document.querySelector('#services input');
    
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (subscribeInput && subscribeInput.value.trim() !== "") {
                const email = subscribeInput.value;
                subscribeInput.value = "";
                showNotification('Subscribed!', `Confirmation sent to ${email}`, 'success');
            } else {
                showNotification('Oops!', 'Please enter a valid email address.', 'error');
            }
        });
    }
});
