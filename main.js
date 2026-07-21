// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartUI() {
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.textContent = `Cart (${cart.length})`;
    }
}

function addToCart(medicine) {
    cart.push(medicine);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    alert(`${medicine.name} added to cart!`);
}

// Load Featured Medicines
let allMedicines = [];

async function loadFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;

    try {
        if (allMedicines.length === 0) {
            const response = await fetch('/api/medicines');
            allMedicines = await response.json();
        }
        renderMedicines(allMedicines);
    } catch (error) {
        console.error('Error loading medicines:', error);
    }
}

function renderMedicines(medicines) {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    
    grid.innerHTML = medicines.map(med => `
        <div class="card">
            <img src="${med.image}" alt="${med.name}">
            <div class="card-content">
                <span class="category" style="font-size: 0.75rem; color: #64748b; text-transform: uppercase;">${med.category}</span>
                <h3>${med.name}</h3>
                <p>${med.description}</p>
                <div class="price">₹${med.price}</div>
                <button class="btn" onclick='addToCart(${JSON.stringify(med)})'>Add to Cart</button>
                ${!med.otc ? '<div style="color: #ef4444; font-size: 0.75rem; margin-top: 0.5rem; font-weight: 600;">※ Prescription Validation Required</div>' : ''}
            </div>
        </div>
    `).join('');
}

function filterMedicines() {
    const searchTerm = document.getElementById('search-medicine')?.value.toLowerCase() || '';
    const category = document.getElementById('filter-category')?.value || 'all';

    const filtered = allMedicines.filter(med => {
        const matchesSearch = med.name.toLowerCase().includes(searchTerm) || 
                            med.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || med.category === category;
        return matchesSearch && matchesCategory;
    });

    renderMedicines(filtered);
}

// Services Modal Logic
function toggleServicesModal(show) {
    const modal = document.getElementById('services-modal-overlay');
    if (modal) {
        if (show) {
            modal.classList.add('active');
        } else {
            modal.classList.remove('active');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    loadFeatured();
    
    // Services Link Listener
    const servicesLink = document.getElementById('services-nav-link');
    if (servicesLink) {
        servicesLink.onclick = (e) => {
            e.preventDefault();
            toggleServicesModal(true);
        };
    }

    // Modal Close Logic
    const closeModalBtn = document.getElementById('close-services-modal');
    const modalOverlay = document.getElementById('services-modal-overlay');
    
    if (closeModalBtn) {
        closeModalBtn.onclick = () => toggleServicesModal(false);
    }
    
    if (modalOverlay) {
        modalOverlay.onclick = (e) => {
            if (e.target === modalOverlay) toggleServicesModal(false);
        };
    }
    
    // Search & Filter
    document.getElementById('search-medicine')?.addEventListener('input', filterMedicines);
    document.getElementById('filter-category')?.addEventListener('change', filterMedicines);
    
    // Close Chatbot button logic
    const closeBtn = document.getElementById('close-chat');
    const chatbot = document.getElementById('chatbot');
    if (closeBtn && chatbot) {
        closeBtn.onclick = () => chatbot.style.display = 'none';
    }
});
