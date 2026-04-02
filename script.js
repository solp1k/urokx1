const products = [
    {
        id: 1,
        name: "Смартфон XYZ",
        price: 29999,
        oldPrice: 34999,
        description: "Современный смартфон с отличной камерой и мощным процессором",
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Smartphone",
        category: "smartphones",
        onSale: true,
        saleDiscount: 14
    },
    {
        id: 2,
        name: "Ноутбук Pro",
        price: 54999,
        oldPrice: 64999,
        description: "Мощный ноутбук для работы, игр и творчества",
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Laptop",
        category: "laptops",
        onSale: true,
        saleDiscount: 15
    },
    {
        id: 3,
        name: "Наушники Wireless",
        price: 4999,
        oldPrice: 6999,
        description: "Беспроводные наушники с активным шумоподавлением",
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Headphones",
        category: "audio",
        onSale: true,
        saleDiscount: 28
    },
    {
        id: 4,
        name: "Умные часы",
        price: 8999,
        oldPrice: 11999,
        description: "Стильные умные часы с мониторингом здоровья",
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Watch",
        category: "wearables",
        onSale: true,
        saleDiscount: 25
    },
    {
        id: 5,
        name: "Планшет Tab",
        price: 19999,
        oldPrice: 24999,
        description: "Удобный планшет для работы и развлечений",
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Tablet",
        category: "tablets",
        onSale: true,
        saleDiscount: 20
    },
    {
        id: 6,
        name: "Фотоаппарат Zoom",
        price: 34999,
        oldPrice: 39999,
        description: "Профессиональная камера для красивых фотографий",
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Camera",
        category: "cameras",
        onSale: true,
        saleDiscount: 12
    },
    {
        id: 7,
        name: "Смартфон Galaxy",
        price: 39999,
        description: "Флагманский смартфон с отличной камерой",
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Galaxy",
        category: "smartphones",
        onSale: false
    },
    {
        id: 8,
        name: "Игровой ноутбук",
        price: 89999,
        description: "Мощный игровой ноутбук с RTX 3060",
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Gaming+Laptop",
        category: "laptops",
        onSale: false
    }
];

let cart = [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    createFloatingShapes();
    displayPopularProducts();
    displayCatalogProducts();
    displaySaleProducts();
    displayFavorites();
    loadCart();
    updateFavoritesCount();
    checkActiveSection();
});

function createFloatingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'floating-shapes';
    
    for (let i = 1; i <= 6; i++) {
        const shape = document.createElement('div');
        shape.className = `shape shape${i}`;
        shapesContainer.appendChild(shape);
    }
    
    document.body.insertBefore(shapesContainer, document.body.firstChild);
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${sectionId}-section`).classList.add('active');
    
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.classList.remove('active');
    });
    document.getElementById(`nav-${sectionId}`).classList.add('active');
    
    if (sectionId === 'catalog') {
        filterProducts();
    } else if (sectionId === 'favorites') {
        displayFavorites();
    }
}

function checkActiveSection() {
    const hash = window.location.hash.slice(1) || 'home';
    showSection(hash);
}

function displayPopularProducts() {
    const container = document.getElementById('popularProducts');
    if (!container) return;
    
    const popularProducts = products.slice(0, 3);
    
    container.innerHTML = '';
    popularProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

function displayCatalogProducts() {
    const container = document.getElementById('catalogProducts');
    if (!container) return;
    
    let filteredProducts = [...products];
    
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentFilter);
    }
    
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    filteredProducts = sortProductsArray(filteredProducts, currentSort);
    
    container.innerHTML = '';
    filteredProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
    
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: white; padding: 2rem;">Товары не найдены</p>';
    }
}

function displaySaleProducts() {
    const container = document.getElementById('saleProducts');
    if (!container) return;
    
    const saleProducts = products.filter(p => p.onSale);
    
    container.innerHTML = '';
    saleProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

function displayFavorites() {
    const container = document.getElementById('favoritesProducts');
    if (!container) return;
    
    const favoriteProducts = products.filter(p => favorites.includes(p.id));
    
    container.innerHTML = '';
    favoriteProducts.forEach(product => {
        container.appendChild(createProductCard(product));
    });
    
    if (favoriteProducts.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: white; padding: 2rem;">В избранном пока нет товаров</p>';
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const isFavorite = favorites.includes(product.id);
    const isInCart = cart.some(item => item.id === product.id);
    
    card.innerHTML = `
        ${product.onSale ? '<span class="promo-tag">🔥 -' + product.saleDiscount + '%</span>' : ''}
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-price">
            ${product.oldPrice ? '<span style="text-decoration: line-through; color: #999; font-size: 1rem; margin-right: 0.5rem;">' + product.oldPrice.toLocaleString() + ' ₽</span>' : ''}
            ${product.price.toLocaleString()} ₽
        </div>
        <div class="product-actions">
            <button class="add-to-cart-btn ${isInCart ? 'in-cart' : ''}" onclick="addToCart(${product.id}, event)">
                ${isInCart ? '✅ В корзине' : '🛒 В корзину'}
            </button>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${product.id}, event)">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
        </div>
    `;
    
    return card;
}

function addToCart(productId, event) {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    saveCart();
    showNotification(`✨ Товар "${product.name}" добавлен в корзину`);
    
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.innerHTML = '✅ В корзине';
    }, 200);
    
    updateProductButtons(productId);
}

function toggleFavorite(productId, event) {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        showNotification(`💔 Товар "${product.name}" удален из избранного`);
    } else {
        favorites.push(productId);
        showNotification(`❤️ Товар "${product.name}" добавлен в избранное`);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoritesCount();
    updateFavoriteButtons(productId);
    
    if (document.getElementById('favorites-section') && document.getElementById('favorites-section').classList.contains('active')) {
        displayFavorites();
    }
}

function updateFavoritesCount() {
    const countElement = document.getElementById('favoritesCount');
    if (countElement) {
        countElement.textContent = favorites.length;
    }
}

function updateProductButtons(productId) {
    const buttons = document.querySelectorAll(`.add-to-cart-btn[onclick="addToCart(${productId}, event)"]`);
    const isInCart = cart.some(item => item.id === productId);
    
    buttons.forEach(button => {
        if (isInCart) {
            button.innerHTML = '✅ В корзине';
            button.classList.add('in-cart');
        } else {
            button.innerHTML = '🛒 В корзину';
            button.classList.remove('in-cart');
        }
    });
}

function updateFavoriteButtons(productId) {
    const buttons = document.querySelectorAll(`.favorite-btn[onclick="toggleFavorite(${productId}, event)"]`);
    const isFavorite = favorites.includes(productId);
    
    buttons.forEach(button => {
        if (isFavorite) {
            button.innerHTML = '❤️';
            button.classList.add('active');
        } else {
            button.innerHTML = '🤍';
            button.classList.remove('active');
        }
    });
}

function filterProducts() {
    const filterElement = document.getElementById('categoryFilter');
    if (filterElement) {
        currentFilter = filterElement.value;
    }
    displayCatalogProducts();
}

function sortProducts() {
    const sortElement = document.getElementById('sortFilter');
    if (sortElement) {
        currentSort = sortElement.value;
    }
    displayCatalogProducts();
}

function sortProductsArray(productsArray, sortType) {
    const sorted = [...productsArray];
    
    switch(sortType) {
        case 'priceAsc':
            return sorted.sort((a, b) => a.price - b.price);
        case 'priceDesc':
            return sorted.sort((a, b) => b.price - a.price);
        case 'nameAsc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'nameDesc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        default:
            return sorted;
    }
}

function searchProducts() {
    const searchElement = document.getElementById('searchInput');
    if (searchElement) {
        searchQuery = searchElement.value;
    }
    displayCatalogProducts();
}

function applyPromoCode(code) {
    showNotification(`🎉 Промокод ${code} активирован! Скидка применена`);
}

function clearFavorites() {
    if (favorites.length > 0) {
        favorites = [];
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateFavoritesCount();
        showNotification('🗑️ Избранное очищено');
        
        const buttons = document.querySelectorAll('.favorite-btn');
        buttons.forEach(button => {
            button.innerHTML = '🤍';
            button.classList.remove('active');
        });
        
        if (document.getElementById('favorites-section') && document.getElementById('favorites-section').classList.contains('active')) {
            displayFavorites();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    
    if (!cartItems || !cartTotal || !cartCount) return;
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCount.style.animation = 'pulse 0.3s';
        setTimeout(() => {
            cartCount.style.animation = '';
        }, 300);
    }
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">🛒 Корзина пуста</p>';
        cartTotal.textContent = '0';
    } else {
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span style="font-weight: bold; min-width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="remove-item" onclick="removeFromCart(${item.id})">×</div>
            `;
            cartItems.appendChild(cartItem);
        });
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            saveCart();
            updateProductButtons(productId);
        }
    }
}

function removeFromCart(productId) {
    const product = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCart();
    if (product) {
        showNotification(`❌ Товар "${product.name}" удален из корзины`);
    }
    updateProductButtons(productId);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
        
        cart.forEach(item => {
            updateProductButtons(item.id);
        });
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (!cartSidebar || !overlay) return;
    
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    
    if (cartSidebar.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('❌ Корзина пуста!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification('✅ Заказ успешно оформлен!', 5000);
    
    setTimeout(() => {
        alert(`🎉 Спасибо за заказ!\n\nСумма заказа: ${total.toLocaleString()} ₽\n\nВ ближайшее время с вами свяжется менеджер для подтверждения заказа.`);
    }, 500);
    
    cart = [];
    saveCart();
    updateCart();
    toggleCart();
    
    products.forEach(product => {
        updateProductButtons(product.id);
    });
}

function sendMessage(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;
    
    showNotification(`✉️ Спасибо, ${name}! Ваше сообщение отправлено`);
    form.reset();
}

function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}