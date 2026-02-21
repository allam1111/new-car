// Register Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// EXCLUSIVE FLEET DATA
const cars = [
    {
        id: 1,
        name: "Phantom Black Edition",
        price: "$450,000",
        specs: { engine: "V12 Biturbo", power: "630 HP", topSpeed: "330 km/h", zeroSixty: "3.2s" },
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200",
        category: "Exotic"
    },
    {
        id: 2,
        name: "Venom GT Concept",
        price: "$1,200,000",
        specs: { engine: "Triple Electric", power: "1400 HP", topSpeed: "400+ km/h", zeroSixty: "1.9s" },
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200",
        category: "Hypercar"
    },
    {
        id: 3,
        name: "Azure Spyder",
        price: "$280,000",
        specs: { engine: "Flat-6 Mid", power: "500 HP", topSpeed: "310 km/h", zeroSixty: "3.4s" },
        image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&q=80&w=1200",
        category: "Sport"
    },
    {
        id: 4,
        name: "Titanium SUV Ultra",
        price: "$195,000",
        specs: { engine: "W12 Hybrid", power: "650 HP", topSpeed: "290 km/h", zeroSixty: "3.8s" },
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200",
        category: "Luxury"
    },
    {
        id: 5,
        name: "Ghost Silver Wraith",
        price: "$390,000",
        specs: { engine: "6.75L V12", power: "563 HP", topSpeed: "250 km/h", zeroSixty: "4.8s" },
        image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200",
        category: "Luxury"
    },
    {
        id: 6,
        name: "Pista Rosso Corsa",
        price: "$480,000",
        specs: { engine: "3.9L V8 Twin", power: "710 HP", topSpeed: "340 km/h", zeroSixty: "2.8s" },
        image: "https://images.unsplash.com/photo-1592193660027-5831f584d715?auto=format&fit=crop&q=80&w=1200",
        category: "Exotic"
    },
    {
        id: 7,
        name: "Monaco Grand Tourer",
        price: "$245,000",
        specs: { engine: "4.0L V8", power: "542 HP", topSpeed: "318 km/h", zeroSixty: "3.9s" },
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200",
        category: "Sport"
    },
    {
        id: 8,
        name: "Midnight Stallion",
        price: "$520,000",
        specs: { engine: "6.5L V12", power: "789 HP", topSpeed: "340 km/h", zeroSixty: "2.9s" },
        image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1200",
        category: "Exotic"
    }
];

function orderViaWhatsApp(carName) {
    const phoneNumber = "201091563606"; // User's number or placeholder
    const message = encodeURIComponent(`Hello, I am interested in the ${carName}. Please provide more details.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}


// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderFleet();
    initAnimations();
    initInteractions();
});

/* Cursor Logic Removed */

// 2. STICKY NAVBAR
function initNavbar() {
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Active Link Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}

// 3. DYNAMIC FLEET RENDERING
function renderFleet() {
    const grid = document.getElementById('inventory-grid');
    if (!grid) return;

    grid.innerHTML = cars.map(car => `
        <div class="card-v3" data-id="${car.id}">
            <img src="${car.image}" alt="${car.name}" class="card-img-v3">
            <div class="card-content-v3">
                <span class="sub-title">${car.category}</span>
                <h3>${car.name}</h3>
                <p class="card-price-v3">${car.price}</p>
                <button class="btn-lux-text" onclick="showCarDetails(${car.id})">Discovery Details</button>
            </div>
        </div>
    `).join('');
}

// 4. GSAP PRO ANIMATIONS
function initAnimations() {
    // Hero Entrance
    const heroTl = gsap.timeline();
    heroTl.from('.hero-label-v3', { opacity: 0, y: 30, duration: 1, ease: 'power4.out' })
        .from('.hero-title-v3', { opacity: 0, scale: 0.98, duration: 1.5, ease: 'power4.out' }, '-=0.5')
        .from('.hero-desc-center', { opacity: 0, y: 20, duration: 1, ease: 'power4.out' }, '-=0.8')
        .from('.btn-lux-center', { opacity: 0, y: 30, duration: 1, ease: 'back.out(1.7)' }, '-=0.6');

    // Hero Parallax
    gsap.to('.hero-img-v3', {
        yPercent: 20,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-v3',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Section Reveals
    gsap.utils.toArray('.section-header-center').forEach(header => {
        gsap.from(header, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: header,
                start: 'top 85%'
            }
        });
    });

    // Card Grid Entrance
    gsap.utils.toArray('.card-v3').forEach((card, i) => {
        gsap.from(card, {
            opacity: 0,
            y: 100,
            duration: 1.2,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 90%'
            }
        });
    });
}

// 5. FUNCTIONAL INTERACTIONS
function initInteractions() {
    // Smooth Scroll Buttons
    const exploreBtn = document.getElementById('explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            gsap.to(window, { duration: 1.5, scrollTo: '#inventory', ease: 'power4.inOut' });
        });
    }

    const storyBtn = document.getElementById('story-btn');
    if (storyBtn) {
        storyBtn.addEventListener('click', () => {
            alert('Opening Concierge Story Mode...');
        });
    }

    // Modal Close
    const closeModal = document.querySelector('.modal-v3-close');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            document.getElementById('details-modal').classList.remove('active');
        });
    }

    // Nav Click Handling
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            gsap.to(window, { duration: 1, scrollTo: target, ease: 'power3.inOut' });
        });
    });
}

// 6. CAR DETAIL LOGIC (FIXED)
function showCarDetails(id) {
    const car = cars.find(c => c.id === id);
    const modal = document.getElementById('details-modal');
    const area = document.getElementById('modal-content-area');

    area.innerHTML = `
        <div class="modal-grid">
            <div class="modal-visual">
                <img src="${car.image}" alt="${car.name}" class="modal-img">
            </div>
            <div class="modal-info">
                <span class="sub-title">${car.category}</span>
                <h2>${car.name}</h2>
                <div class="price">${car.price}</div>
                
                <div class="modal-specs">
                    <div class="spec-item">
                        <span class="label">ENGINE</span>
                        <span class="val">${car.specs.engine}</span>
                    </div>
                    <div class="spec-item">
                        <span class="label">POWER</span>
                        <span class="val">${car.specs.power}</span>
                    </div>
                    <div class="spec-item">
                        <span class="label">TOP SPEED</span>
                        <span class="val">${car.specs.topSpeed}</span>
                    </div>
                    <div class="spec-item">
                        <span class="label">0-100 KM/H</span>
                        <span class="val">${car.specs.zeroSixty}</span>
                    </div>
                </div>

                <div class="modal-actions">
                    <button class="btn-lux-center" style="width: 100%; margin-bottom: 1rem;" onclick="orderViaWhatsApp('${car.name}')">Reserve via WhatsApp</button>
                    <button class="btn-lux-outline" style="width: 100%;" onclick="alert('Concierge notified for ${car.name}')">Book a Consultation</button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    gsap.from('.modal-v3-content', { scale: 0.95, opacity: 0, duration: 0.4, ease: 'power2.out' });
}
