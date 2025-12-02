// Basic JavaScript for MGTS Helmets website

// Prevent form submission for demo purposes
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
        });
    }
});

// Smooth scrolling for navigation (if needed in future)
