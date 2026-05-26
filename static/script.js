document.addEventListener('DOMContentLoaded', () => {
    console.log("She Can Foundation Website Loaded");

    // Smooth Scrolling for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form Submission Handler
    const joinForm = document.querySelector('form[action="/join"]');
    
    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            // Note: Since we are using Flask POST, default behavior submits normally.
            // However, we can add a UI feedback listener if using AJAX.
            
            const submitBtn = joinForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;
            
            // Allow form to submit normally to Flask
            setTimeout(() => {
                // This runs briefly before page reload
                console.log("Form submitted to backend");
            }, 100);
        });
    }

    // Navbar Color Change on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
        } else {
            nav.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
        }
    });
});