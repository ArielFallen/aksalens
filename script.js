// 1. Inisialisasi Animasi AOS
AOS.init({ once: true, offset: 100 });

// 2. Preloader Logic (Dibuat Agak Lama agar terlihat keren)
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    // Memberikan jeda 2.5 detik (2500 milidetik) sebelum loading hilang
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    }, 2500); 
});

// 3. Custom Cursor Logic
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.style.left = `${posX}px`;
    cursorOutline.style.top = `${posY}px`;
});

const hoverElements = document.querySelectorAll('a, button, input[type="range"], .faq-question');
hoverElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '50px';
        cursorOutline.style.height = '50px';
        cursorOutline.style.backgroundColor = 'rgba(255, 74, 28, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// 4. Efek Sticky Navbar saat di-scroll
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 5. Fitur Dark Mode / Light Mode Toggle
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIcon = themeToggleBtn.querySelector('i');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.setAttribute('data-theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
});

// 6. Before/After Image Slider Logic (Color Grading)
const slider = document.getElementById('sliderRange');
const imgAfter = document.getElementById('imgAfter');
const sliderLine = document.getElementById('sliderLine');

if (slider) {
    slider.addEventListener('input', (e) => {
        let value = e.target.value;
        imgAfter.style.clipPath = `polygon(0 0, ${value}% 0, ${value}% 100%, 0 100%)`;
        sliderLine.style.left = `${value}%`;
    });
}

// 7. FAQ Accordion Logic
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});
// Function for Stats Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // Semakin kecil angkanya, semakin cepat animasinya

const startCounter = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer agar animasi jalan saat section terlihat saja
const statsSection = document.querySelector('.stats-section');
const observerOptions = { threshold: 0.5 };

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter();
            observer.unobserve(entry.target); // Animasi hanya jalan sekali
        }
    });
}, observerOptions);

if (statsSection) {
    statsObserver.observe(statsSection);
}