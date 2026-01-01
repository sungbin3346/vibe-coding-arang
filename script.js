// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');

mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Hero Slider
const sliderDots = document.querySelectorAll('.slider-dot');
const heroNavPrev = document.querySelector('.hero-nav.prev');
const heroNavNext = document.querySelector('.hero-nav.next');
let currentSlide = 1;

const heroBackgrounds = [
    'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    'linear-gradient(135deg, #2d1b4e 0%, #1a1a2e 50%, #16213e 100%)',
    'linear-gradient(135deg, #0f3460 0%, #1a1a2e 50%, #2d1b4e 100%)'
];

function updateSlider(index) {
    sliderDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    document.querySelector('.hero').style.background = heroBackgrounds[index];
    currentSlide = index;
}

sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => updateSlider(index));
});

heroNavPrev.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + 3) % 3;
    updateSlider(currentSlide);
});

heroNavNext.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % 3;
    updateSlider(currentSlide);
});

// Auto slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % 3;
    updateSlider(currentSlide);
}, 5000);

// Product Tabs
const tabBtns = document.querySelectorAll('.tab-btn');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Add animation effect
        const productsGrid = document.querySelector('.products-grid');
        productsGrid.style.opacity = '0';
        productsGrid.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            productsGrid.style.transition = 'all 0.3s ease';
            productsGrid.style.opacity = '1';
            productsGrid.style.transform = 'translateY(0)';
        }, 100);
    });
});

// Scroll to Top
const topBtn = document.getElementById('topBtn');

topBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Show/Hide floating buttons based on scroll
window.addEventListener('scroll', () => {
    const floatingButtons = document.querySelector('.floating-buttons');
    if (window.pageYOffset > 300) {
        floatingButtons.style.opacity = '1';
        floatingButtons.style.visibility = 'visible';
    } else {
        floatingButtons.style.opacity = '0';
        floatingButtons.style.visibility = 'hidden';
    }
});

// Initial state for floating buttons
document.querySelector('.floating-buttons').style.opacity = '0';
document.querySelector('.floating-buttons').style.visibility = 'hidden';
document.querySelector('.floating-buttons').style.transition = 'all 0.3s ease';

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate elements on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.discovery-card, .product-card, .announcement-card, .news-card, .new-product-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for animated elements
document.querySelectorAll('.discovery-card, .product-card, .announcement-card, .news-card, .new-product-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.5s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Products slider navigation
const productsSliderPrev = document.querySelector('.products-slider .slider-nav.prev');
const productsSliderNext = document.querySelector('.products-slider .slider-nav.next');
const productsGrid = document.querySelector('.products-grid');

let productScrollPosition = 0;

if (productsSliderPrev && productsSliderNext) {
    productsSliderPrev.addEventListener('click', () => {
        productScrollPosition = Math.max(productScrollPosition - 300, 0);
        productsGrid.scrollTo({
            left: productScrollPosition,
            behavior: 'smooth'
        });
    });

    productsSliderNext.addEventListener('click', () => {
        productScrollPosition = Math.min(productScrollPosition + 300, productsGrid.scrollWidth - productsGrid.clientWidth);
        productsGrid.scrollTo({
            left: productScrollPosition,
            behavior: 'smooth'
        });
    });
}

// Add hover effect to cards
document.querySelectorAll('.discovery-card, .product-card, .announcement-card, .new-product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Search functionality
const searchInput = document.querySelector('.search-box input');
const searchBtn = document.querySelector('.search-box button');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            alert(`"${searchTerm}" 검색 결과를 표시합니다.`);
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                alert(`"${searchTerm}" 검색 결과를 표시합니다.`);
            }
        }
    });
}

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

console.log('BioClone Website Loaded Successfully!');

