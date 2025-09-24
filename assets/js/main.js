// Navigation highlight for active page
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    if (window.location.pathname.endsWith(link.getAttribute('href'))) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Fade-in animation for main content
window.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.main-content').classList.add('facertificates');
});

// Project filtering (only on projects.html)
if (window.location.pathname.endsWith('projects.html')) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-category');
            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Contact form validation (only on contact.html)
if (window.location.pathname.endsWith('contact.html')) {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Simple validation
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        if (!name || !email || !message) {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.color = '#c0392b';
            return;
        }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = '#c0392b';
            return;
        }
        formMessage.textContent = 'Thank you for your message! (This is a demo.)';
        formMessage.style.color = 'var(--color-accent)';
        form.reset();
    });
}
