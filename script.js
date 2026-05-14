// Sticky Header

const stickyHeader = document.getElementById('stickyHeader');

window.addEventListener('scroll', () => {

    if (window.scrollY > 500) {
        stickyHeader.classList.add('visible');
    } else {
        stickyHeader.classList.remove('visible');
    }

});


// Mobile Menu

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});


// Image Gallery

const mainImage = document.getElementById('mainImage');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach((thumb) => {

    thumb.addEventListener('click', () => {

        thumbs.forEach((t) => {
            t.classList.remove('active');
        });

        thumb.classList.add('active');
        mainImage.src = thumb.src;

    });

});


// Image Zoom

const zoomPreview = document.getElementById('zoomPreview');
const imageWrapper = document.querySelector('.main-image-wrapper');

imageWrapper.addEventListener('mousemove', (e) => {

    const rect = imageWrapper.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    zoomPreview.style.backgroundImage = `url(${mainImage.src})`;
    zoomPreview.style.backgroundPosition = `${x}% ${y}%`;

});


// FAQ Accordion

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {

    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });

});


// Applications Slider

const sliderTrack = document.getElementById('sliderTrack');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

nextBtn.addEventListener('click', () => {

    sliderTrack.scrollBy({
        left: 350,
        behavior: 'smooth'
    });

});

prevBtn.addEventListener('click', () => {

    sliderTrack.scrollBy({
        left: -350,
        behavior: 'smooth'
    });

});