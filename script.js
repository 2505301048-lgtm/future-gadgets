/* ================================================================
   Google Anti-Gravity Futuristic Gadgets — Main JavaScript
   ================================================================ */

// ── Product Data ─────────────────────────────────────────────────
const products = [
    {
        id: 1,
        name: "NeuroVision Pro Glasses",
        desc: "AR smart glasses with real-time holographic overlay and AI-powered visual processing.",
        price: 899,
        rating: 4.8,
        category: "glasses",
        icon: "visibility",
        iconColor: "#4285F4",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Orion AI Companion",
        desc: "Your personal AI assistant sphere — voice-controlled, emotion-aware, always learning.",
        price: 599,
        rating: 4.9,
        category: "ai",
        icon: "smart_toy",
        iconColor: "#EA4335",
        badge: "New"
    },
    {
        id: 3,
        name: "HoloDesk X1",
        desc: "Tabletop holographic display for immersive 3D presentations and entertainment.",
        price: 1299,
        rating: 4.7,
        category: "holographic",
        icon: "view_in_ar",
        iconColor: "#FBBC05",
        badge: null
    },
    {
        id: 4,
        name: "Quantum Watch Elite",
        desc: "Health-tracking smartwatch with biometric sensors, AI coaching, and 14-day battery.",
        price: 449,
        rating: 4.6,
        category: "watches",
        icon: "watch",
        iconColor: "#34A853",
        badge: null
    },
    {
        id: 5,
        name: "SkyLens Drone S5",
        desc: "Ultra-compact 4K drone with obstacle avoidance, 45-min flight, and follow-me mode.",
        price: 749,
        rating: 4.8,
        category: "drones",
        icon: "flight",
        iconColor: "#4285F4",
        badge: "Popular"
    },
    {
        id: 6,
        name: "Neural Buds Pro",
        desc: "Brain-wave adaptive earbuds with spatial audio and real-time language translation.",
        price: 349,
        rating: 4.5,
        category: "audio",
        icon: "headphones",
        iconColor: "#7c4dff",
        badge: null
    },
    {
        id: 7,
        name: "AuraLens Lite",
        desc: "Lightweight everyday smart glasses with notifications, navigation, and voice control.",
        price: 399,
        rating: 4.4,
        category: "glasses",
        icon: "visibility",
        iconColor: "#4285F4",
        badge: null
    },
    {
        id: 8,
        name: "Echo Mind Hub",
        desc: "Smart home AI hub with holographic interface, multi-room control, and proactive routines.",
        price: 799,
        rating: 4.7,
        category: "ai",
        icon: "smart_toy",
        iconColor: "#EA4335",
        badge: "Featured"
    },
    {
        id: 9,
        name: "HoloFrame Mini",
        desc: "Portable holographic photo frame that brings your memories to life in 3D.",
        price: 199,
        rating: 4.3,
        category: "holographic",
        icon: "view_in_ar",
        iconColor: "#FBBC05",
        badge: null
    },
    {
        id: 10,
        name: "PulseX Fitness Band",
        desc: "Advanced fitness tracker with ECG, SpO2, stress monitoring, and sleep analysis.",
        price: 179,
        rating: 4.5,
        category: "watches",
        icon: "watch",
        iconColor: "#34A853",
        badge: null
    },
    {
        id: 11,
        name: "PhantomX Racing Drone",
        desc: "High-speed FPV racing drone with 120 km/h top speed and immersive VR goggles.",
        price: 1099,
        rating: 4.9,
        category: "drones",
        icon: "flight",
        iconColor: "#4285F4",
        badge: "Top Rated"
    },
    {
        id: 12,
        name: "SonicWave Studio",
        desc: "Over-ear headphones with neural EQ, active noise cancellation, and 60-hour battery.",
        price: 279,
        rating: 4.6,
        category: "audio",
        icon: "headphones",
        iconColor: "#7c4dff",
        badge: null
    }
];

// ── State ────────────────────────────────────────────────────────
let cart = [];

// ── DOM Elements ─────────────────────────────────────────────────
const productGrid     = document.getElementById("productGrid");
const noResults       = document.getElementById("noResults");
const cartBtn         = document.getElementById("cartBtn");
const cartOverlay     = document.getElementById("cartOverlay");
const cartDrawer      = document.getElementById("cartDrawer");
const cartClose       = document.getElementById("cartClose");
const cartItems       = document.getElementById("cartItems");
const cartEmpty       = document.getElementById("cartEmpty");
const cartFooter      = document.getElementById("cartFooter");
const cartCount       = document.getElementById("cartCount");
const cartTotal       = document.getElementById("cartTotal");
const checkoutBtn     = document.getElementById("checkoutBtn");
const successModal    = document.getElementById("successModal");
const closeModal      = document.getElementById("closeModal");
const contactForm     = document.getElementById("contactForm");
const menuBtn         = document.getElementById("menuBtn");
const navLinks        = document.getElementById("navLinks");
const header          = document.getElementById("header");
const toastContainer  = document.getElementById("toastContainer");

// Filter elements
const categoryFilter  = document.getElementById("categoryFilter");
const priceFilter     = document.getElementById("priceFilter");
const ratingFilter    = document.getElementById("ratingFilter");
const sortFilter      = document.getElementById("sortFilter");


// ══════════════════════════════════════════════════════════════════
// 1. RENDER PRODUCTS
// ══════════════════════════════════════════════════════════════════

/**
 * Creates a single product card's HTML string.
 * @param {Object} product - The product data object.
 * @returns {string} HTML string for the product card.
 */
function createProductCard(product) {
    // Generate star display
    const fullStars = Math.floor(product.rating);
    const hasHalf   = product.rating % 1 >= 0.3;
    let starsHTML   = "";
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<span class="material-icons-round">star</span>';
    }
    if (hasHalf) {
        starsHTML += '<span class="material-icons-round">star_half</span>';
    }

    const badgeHTML = product.badge
        ? `<span class="product-badge">${product.badge}</span>`
        : "";

    return `
        <div class="product-card reveal" data-id="${product.id}">
            <div class="product-img">
                ${badgeHTML}
                <span class="material-icons-round" style="color:${product.iconColor}">${product.icon}</span>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.desc}</p>
                <div class="product-meta">
                    <span class="product-price">$${product.price.toLocaleString()}</span>
                    <span class="product-rating">${starsHTML} ${product.rating}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <span class="material-icons-round">add_shopping_cart</span> Add to Cart
                </button>
            </div>
        </div>
    `;
}

/**
 * Renders a filtered and sorted list of products into the grid.
 * @param {Array} list - Array of product objects to render.
 */
function renderProducts(list) {
    if (list.length === 0) {
        productGrid.innerHTML = "";
        noResults.style.display = "block";
        return;
    }
    noResults.style.display = "none";
    productGrid.innerHTML = list.map(createProductCard).join("");

    // Trigger scroll reveal on newly rendered cards
    requestAnimationFrame(() => {
        document.querySelectorAll(".product-card.reveal").forEach(card => {
            observeReveal(card);
        });
    });
}


// ══════════════════════════════════════════════════════════════════
// 2. FILTER & SORT
// ══════════════════════════════════════════════════════════════════

/** Reads current filter values and re-renders the product grid. */
function applyFilters() {
    let filtered = [...products];

    // Category filter
    const cat = categoryFilter.value;
    if (cat !== "all") {
        filtered = filtered.filter(p => p.category === cat);
    }

    // Price range filter
    const price = priceFilter.value;
    if (price !== "all") {
        const [min, max] = price.split("-").map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    // Rating filter
    const rating = ratingFilter.value;
    if (rating !== "all") {
        filtered = filtered.filter(p => p.rating >= parseFloat(rating));
    }

    // Sort
    const sort = sortFilter.value;
    switch (sort) {
        case "price-low":
            filtered.sort((a, b) => a.price - b.price);
            break;
        case "price-high":
            filtered.sort((a, b) => b.price - a.price);
            break;
        case "rating":
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }

    renderProducts(filtered);
}

// Attach filter change listeners
[categoryFilter, priceFilter, ratingFilter, sortFilter].forEach(el => {
    el.addEventListener("change", applyFilters);
});


// ══════════════════════════════════════════════════════════════════
// 3. CART SYSTEM
// ══════════════════════════════════════════════════════════════════

/**
 * Adds a product to the cart or increments its quantity.
 * @param {number} id - The product ID to add.
 */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCart();
    showToast(`${product.name} added to cart`);
}

/**
 * Removes a product entirely from the cart.
 * @param {number} id - The product ID to remove.
 */
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

/**
 * Changes the quantity of a cart item.
 * @param {number} id  - Product ID.
 * @param {number} delta - Amount to change (+1 or -1).
 */
function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    updateCart();
}

/** Re-renders the entire cart UI based on current state. */
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    // Update header counter
    cartCount.textContent = totalItems;
    cartCount.classList.remove("bump");
    void cartCount.offsetWidth; // force reflow
    cartCount.classList.add("bump");

    // Update cart drawer items
    if (cart.length === 0) {
        cartEmpty.style.display = "block";
        cartFooter.style.display = "none";
        // Clear only cart-item elements, keep empty message
        cartItems.querySelectorAll(".cart-item").forEach(el => el.remove());
    } else {
        cartEmpty.style.display = "none";
        cartFooter.style.display = "block";

        // Rebuild items
        const itemsHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-icon">
                    <span class="material-icons-round" style="color:${item.iconColor}">${item.icon}</span>
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</span>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                    <span class="qty-value">${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <span class="material-icons-round">delete_outline</span>
                </button>
            </div>
        `).join("");

        // Remove old items and insert new
        cartItems.querySelectorAll(".cart-item").forEach(el => el.remove());
        cartEmpty.insertAdjacentHTML("beforebegin", itemsHTML);
    }

    // Update total
    cartTotal.textContent = `$${totalPrice.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
}


// ══════════════════════════════════════════════════════════════════
// 4. CART DRAWER TOGGLE
// ══════════════════════════════════════════════════════════════════

function openCart()  {
    cartOverlay.classList.add("open");
    cartDrawer.classList.add("open");
    document.body.style.overflow = "hidden";
}
function closeCartDrawer() {
    cartOverlay.classList.remove("open");
    cartDrawer.classList.remove("open");
    document.body.style.overflow = "";
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);


// ══════════════════════════════════════════════════════════════════
// 5. CHECKOUT
// ══════════════════════════════════════════════════════════════════

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    closeCartDrawer();
    successModal.classList.add("open");
    document.body.style.overflow = "hidden";
});

closeModal.addEventListener("click", () => {
    successModal.classList.remove("open");
    document.body.style.overflow = "";
    cart = [];
    updateCart();
});


// ══════════════════════════════════════════════════════════════════
// 6. TOAST NOTIFICATIONS
// ══════════════════════════════════════════════════════════════════

/**
 * Shows a brief toast notification at the bottom-right.
 * @param {string} message - The message to display.
 */
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="material-icons-round">check_circle</span> ${message}`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("toast-out");
        toast.addEventListener("animationend", () => toast.remove());
    }, 2500);
}


// ══════════════════════════════════════════════════════════════════
// 7. CONTACT FORM VALIDATION
// ══════════════════════════════════════════════════════════════════

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    const name    = document.getElementById("contactName");
    const email   = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");

    const nameErr = document.getElementById("nameError");
    const emailErr = document.getElementById("emailError");
    const msgErr  = document.getElementById("messageError");

    // Reset
    [name, email, message].forEach(el => el.classList.remove("invalid"));
    [nameErr, emailErr, msgErr].forEach(el => el.textContent = "");

    // Validate name
    if (name.value.trim().length < 2) {
        name.classList.add("invalid");
        nameErr.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.classList.add("invalid");
        emailErr.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Validate message
    if (message.value.trim().length < 10) {
        message.classList.add("invalid");
        msgErr.textContent = "Message must be at least 10 characters.";
        isValid = false;
    }

    if (isValid) {
        showToast("Message sent successfully!");
        contactForm.reset();
    }
});


// ══════════════════════════════════════════════════════════════════
// 8. MOBILE MENU
// ══════════════════════════════════════════════════════════════════

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const icon = menuBtn.querySelector(".material-icons-round");
    icon.textContent = navLinks.classList.contains("open") ? "close" : "menu";
});

// Close mobile menu on link click
navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.querySelector(".material-icons-round").textContent = "menu";
    });
});


// ══════════════════════════════════════════════════════════════════
// 9. HEADER SCROLL EFFECT
// ══════════════════════════════════════════════════════════════════

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});


// ══════════════════════════════════════════════════════════════════
// 10. ACTIVE NAV LINK ON SCROLL
// ══════════════════════════════════════════════════════════════════

const sections = document.querySelectorAll("section[id]");

function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
        const top    = section.offsetTop;
        const height = section.offsetHeight;
        const id     = section.getAttribute("id");
        const link   = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        }
    });
}

window.addEventListener("scroll", updateActiveNav);


// ══════════════════════════════════════════════════════════════════
// 11. SCROLL REVEAL (Intersection Observer)
// ══════════════════════════════════════════════════════════════════

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

function observeReveal(el) {
    revealObserver.observe(el);
}

// Observe static reveal elements (sections, cards, etc.)
document.querySelectorAll(".category-card, .about-card, .info-card, .section-header").forEach(el => {
    el.classList.add("reveal");
    observeReveal(el);
});


// ══════════════════════════════════════════════════════════════════
// 12. CATEGORY CARD CLICK → FILTER SHOP
// ══════════════════════════════════════════════════════════════════

document.querySelectorAll(".category-card[data-category]").forEach(card => {
    card.addEventListener("click", () => {
        const cat = card.getAttribute("data-category");
        categoryFilter.value = cat;
        applyFilters();
        // Scroll to shop section
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
});


// ══════════════════════════════════════════════════════════════════
// 13. INITIALISE
// ══════════════════════════════════════════════════════════════════

// Render all products on page load
renderProducts(products);
updateCart();
