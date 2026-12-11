// =============================
// MOBILE MENU
// =============================

const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar a');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// Close menu when a navigation link is clicked

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});


// =============================
// STICKY HEADER
// ACTIVE NAVIGATION
// =============================

const header = document.querySelector('.header');

const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {

    header.classList.toggle('sticky', window.scrollY > 100);

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }

    });

    // Close mobile menu while scrolling

    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

});


// =============================
// TYPED TEXT ANIMATION
// =============================

if (typeof Typed !== 'undefined') {

    new Typed('.multiple-text', {

        strings: [
            'Computer Science Engineer',
            'Frontend Developer',
            'Java Developer',
            'Java Full Stack Developer'
        ],

        typeSpeed: 70,
        backSpeed: 50,
        backDelay: 1200,
        loop: true

    });

}


// =============================
// SCROLL REVEAL ANIMATION
// =============================

if (
    typeof ScrollReveal !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    const sr = ScrollReveal({
        distance: '60px',
        duration: 1500,
        delay: 150,
        reset: false
    });

    sr.reveal('.home-content', {
        origin: 'left'
    });

    sr.reveal('.home-image', {
        origin: 'right'
    });

    sr.reveal('.section-heading', {
        origin: 'top'
    });

    sr.reveal('.about-image', {
        origin: 'left'
    });

    sr.reveal('.about-content', {
        origin: 'right'
    });

    sr.reveal('.project-card, .internship-card', {
        origin: 'bottom',
        interval: 150
    });

    sr.reveal('.education-card, .skills-card', {
        origin: 'bottom',
        interval: 150
    });

    sr.reveal('.contact-info, .contact form', {
        origin: 'bottom',
        interval: 150
    });

}


// =============================
// DIGITAL CLOCK - IST
// =============================

function updateClock() {

    const clock = document.getElementById('current-time');

    if (!clock) return;

    const now = new Date();

    const time = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    clock.textContent = 'IST: ' + time;

}

updateClock();

setInterval(updateClock, 1000);


// =============================
// CONTACT FORM
// =============================

const contactForm = document.querySelector('#contact-form');

if (contactForm) {

    contactForm.addEventListener('submit', function(event) {

        event.preventDefault();

        const name = document.querySelector('#name').value.trim();
        const email = document.querySelector('#email').value.trim();
        const subject = document.querySelector('#subject').value.trim();
        const message = document.querySelector('#message').value.trim();

        const formMessage = document.querySelector('#form-message');

        if (!name || !email || !subject || !message) {

            formMessage.textContent = 'Please fill in all fields.';
            return;

        }

        const recipient = 'ashikamanikandan.067@gmail.com';

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        formMessage.textContent =
            'Opening your email application...';

        window.location.href = mailtoLink;

    });

}
