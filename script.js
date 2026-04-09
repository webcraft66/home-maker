// Pyaar Wahi Food Delivery - Interactive Script
// Fully functional cart, mobile nav, animations

let cart = JSON.parse(localStorage.getItem('pyaarWahiCart')) || [];

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Navbar scroll effects
    window.addEventListener('scroll', () => {
        document.querySelector('.navbar')?.classList.toggle('scrolled', window.scrollY > 100);
        document.querySelector('.progress-bar')!.style.width = `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%`;
    });

    // Add to cart
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) {
            const button = e.target.closest('.add-to-cart-btn');
            const card = button.closest('.menu-card');
            const name = card.dataset.name;
            const price = parseInt(card.dataset.price);

            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            localStorage.setItem('pyaarWahiCart', JSON.stringify(cart));
            updateCartCount();
            showNotification(`${name} cart में add!`, 'success');
            button.style.transform = 'scale(0.95)';
            setTimeout(() => button.style.transform = '', 150);
        }
    });

    // Cart UI
    updateCartCount();
    renderCart();
});

function updateCartCount() {
    const count = document.querySelector('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (count) {
        count.textContent = totalItems;
        count.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed; top: 120px; right: 20px; z-index: 3000;
        background: ${type === 'success' ? 'var(--saffron)' : '#ef4444'};
        color: white; padding: 16px 24px; border-radius: 12px;
        box-shadow: var(--shadow-lg); font-weight: 600;
        transform: translateX(400px); transition: transform 0.4s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 400);
    }, 3500);
}

// Cart Modal
const cartModal = document.getElementById('cart-modal');
document.querySelector('.nav-cart a')?.addEventListener('click', (e) => {
    e.preventDefault();
    renderCart();
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

document.getElementById('close-cart')?.addEventListener('click', closeCart);
document.getElementById('checkout-btn')?.addEventListener('click', checkout);

cartModal?.addEventListener('click', (e) => {
    if (e.target === cartModal) closeCart();
});

function closeCart() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

function renderCart() {
    const list = document.getElementById('cart-items-list');
    const totalItems = document.getElementById('cart-total-items');
    const totalPrice = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        list.innerHTML = '<p style="text-align:center;color:#6B7280;padding:3rem;font-size:1.1rem;">आपका cart खाली है 🛒</p>';
    } else {
        list.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <div style="color:#6B7280;font-size:0.95rem;">₹${item.price} × ${item.quantity}</div>
                </div>
                <div style="font-weight:700;color:var(--saffron);">₹${item.price * item.quantity}</div>
            </div>
        `).join('');
    }

    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    totalItems.textContent = `(${itemsCount} items)`;
    totalPrice.textContent = total;
}

function checkout() {
    if (cart.length === 0) return showNotification('Cart खाली है!', 'error');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderText = cart.map(item => `${item.name} ×${item.quantity}`).join(', ') + ` | Total: ₹${total}`;
    
    window.open(`https://wa.me/919876543210?text=Order: ${encodeURIComponent(orderText)}`, '_blank');
    
    showNotification('WhatsApp खुल गया! Order confirm करें।', 'success');
    cart = [];
    localStorage.removeItem('pyaarWahiCart');
    updateCartCount();
    renderCart();
    closeCart();
}

// Order Form
document.querySelector('.order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Order request भेज दिया! WhatsApp पर reply आएगा।', 'success');
    e.target.reset();
});

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.menu-card, .feature-card, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Floating particles
function createFloatingFoods() {
    const foods = ['🍛', '🥘', '🍲', '🍛', '🌶️', '🫑'];
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.textContent = foods[Math.floor(Math.random() * foods.length)];
        particle.style.cssText = `
            position: fixed; font-size: 1.8rem; pointer-events: none;
            left: ${Math.random() * 100}vw; animation: floatFood ${10 + Math.random() * 10}s infinite linear;
            animation-delay: ${Math.random() * 10}s; z-index: 1; top: 100vh; opacity: 0.6;
        `;
        document.body.appendChild(particle);
    }
}

const floatStyle = document.createElement('style');
floatStyle.textContent = `@keyframes floatFood {
    0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
    100% { transform: translateY(-130vh) rotate(720deg); opacity: 0; }
}`;
document.head.appendChild(floatStyle);

window.addEventListener('load', createFloatingFoods);

