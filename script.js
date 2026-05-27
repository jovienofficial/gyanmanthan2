// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. DUST PARTICLES (Canvas)
const canvas = document.getElementById('dust-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 150;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

initParticles();
animateParticles();

// 2. HERO ANIMATIONS
const heroTl = gsap.timeline();
heroTl.from('.hero-title', { opacity: 0, y: 50, duration: 1.2, ease: 'power3.out' })
      .from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' }, '-=0.8')
      .from('.hero-desc', { opacity: 0, duration: 1 }, '-=0.5')
      .from('.hero-buttons', { opacity: 0, scale: 0.9, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.5')
      .from('.scroll-indicator', { opacity: 0, y: -20, duration: 1 }, '-=0.5');

// Hero Parallax on mouse move
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    gsap.to('.parallax-bg', {
        x: x,
        y: y,
        duration: 1,
        ease: 'power2.out'
    });
});

// 3. SCROLL ANIMATIONS

// Parallax background scroll effect
gsap.to('.parallax-bg', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    }
});

// What Was The Renaissance Section
gsap.utils.toArray('.gs-fade-up').forEach((elem, i) => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: 'top 85%',
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: i * 0.2
    });
});

// Floating keywords parallax
gsap.utils.toArray('.gs-float').forEach((kw, i) => {
    gsap.to(kw, {
        scrollTrigger: {
            trigger: '.floating-keywords',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: -100 + (Math.random() * 200),
        x: -50 + (Math.random() * 100),
        rotation: -10 + (Math.random() * 20)
    });
});

// Timeline Section
gsap.utils.toArray('.gs-slide-in').forEach((item, i) => {
    const isEven = i % 2 === 0;
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 80%',
        },
        x: isEven ? -100 : 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
    });
});

// Legends Cards
gsap.utils.toArray('.gs-scale-up').forEach((card, i) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: '.artist-cards',
            start: 'top 75%',
        },
        scale: 0.8,
        opacity: 0,
        rotationY: 30,
        duration: 1.5,
        ease: 'elastic.out(1, 0.7)',
        delay: i * 0.3
    });
});

// Gallery Stagger
ScrollTrigger.batch(".gs-stagger", {
    onEnter: batch => gsap.from(batch, {opacity: 0, y: 50, stagger: 0.15, duration: 1, ease: 'power2.out'}),
    start: 'top 85%'
});

// Innovations Sketch
gsap.from('.gs-sketch', {
    scrollTrigger: {
        trigger: '.innovations-section',
        start: 'top 60%',
    },
    rotation: -15,
    scale: 0.5,
    opacity: 0,
    duration: 2,
    ease: 'power4.out'
});

// Parallax for Innovations BG
gsap.to('.parallax-bg-inno', {
    yPercent: 40,
    ease: 'none',
    scrollTrigger: {
        trigger: '.innovations-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

// Fun Facts 3D Reveal
gsap.from('.fact-card', {
    scrollTrigger: {
        trigger: '.facts-container',
        start: 'top 80%',
    },
    opacity: 0,
    rotationX: -90,
    transformOrigin: "50% 0%",
    stagger: 0.2,
    duration: 1,
    ease: "back.out(1.7)"
});

// Footer
gsap.from('.museum-footer', {
    scrollTrigger: {
        trigger: '.museum-footer',
        start: 'top 90%',
    },
    opacity: 0,
    y: 50,
    duration: 1.5
});

// 4. MODAL LOGIC
const modal = document.getElementById('art-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalArtist = document.getElementById('modal-artist');
const modalYear = document.getElementById('modal-year');
const modalDesc = document.getElementById('modal-desc');

function openModal(title, artist, year, desc, imgSrc) {
    modalImg.src = imgSrc;
    modalTitle.textContent = title;
    modalArtist.textContent = artist;
    modalYear.textContent = year;
    modalDesc.textContent = desc;
    
    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    
    // Animate modal content entry
    gsap.fromTo('.modal-content', 
        { scale: 0.8, opacity: 0, y: 50 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }
    );
}

function closeModal() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500); // Wait for transition to finish
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}
