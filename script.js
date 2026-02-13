// script.js — purple neon interactive
document.addEventListener('DOMContentLoaded', () => {
    // ---- copy email functionality ----
    const copyBtn = document.getElementById('copyEmailBtn');
    const emailSpan = document.getElementById('email');

    if (copyBtn && emailSpan) {
        copyBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const email = emailSpan.innerText;
            navigator.clipboard.writeText(email).then(() => {
                const originalHTML = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> copied';
                setTimeout(() => {
                    copyBtn.innerHTML = originalHTML;
                }, 1600);
            }).catch(() => {
                alert('⌘+C works too');
            });
        });
    }

    // ---- back to top smooth ----
    const topBtn = document.getElementById('backToTop');
    if (topBtn) {
        topBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- active nav link highlighting on scroll ----
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                        link.style.color = '#b300ff';
                        link.style.textShadow = '0 0 10px #b300ff';
                    } else {
                        link.style.color = '#c0c0c0';
                        link.style.textShadow = 'none';
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);

    // ---- skill bars fill on scroll (animation) ----
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                // optional: trigger any additional animation
            }
        });
    }, { threshold: 0.3 });

    skillCards.forEach(card => observer.observe(card));

    // ---- small hover effect on project links ----
    document.querySelectorAll('.project-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.gap = '0.8rem';
        });
        link.addEventListener('mouseleave', () => {
            link.style.gap = '0.5rem';
        });
    });

    // ---- prevent default for demo links ----
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => e.preventDefault());
    });

    // ---- add active class to current nav on page load ----
    setTimeout(() => {
        highlightNav();
    }, 100);
}); 

