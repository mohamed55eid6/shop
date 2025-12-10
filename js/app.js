


let cart = JSON.parse(localStorage.getItem('cart')) || []; 
let products = []; 
let filteredProducts = []; 


const navLinks = document.querySelectorAll('.nav-links a');
const searchIcon = document.querySelector('.nav-icons .icon:first-child'); 
const userIcon = document.querySelector('.nav-icons .icon:nth-child(2)'); 
const heartIcon = document.querySelector('.nav-icons .icon:nth-child(3)');
const cartIcon = document.querySelector('.nav-icons .fa-cart-arrow-down');
const categoryCheckboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]');
const priceMinInput = document.querySelector('.price-input[placeholder="Min"]');
const priceMaxInput = document.querySelector('.price-input[placeholder="Max"]');
const colorDots = document.querySelectorAll('.color-dot');
const tags = document.querySelectorAll('.tag');
const sortDropdown = document.querySelector('.sort-dropdown');
const productGrid = document.querySelector('.product-grid');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const resultsCount = document.querySelector('.results-count');

document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
    updateCartCount();
    updateResultsCount();
});


function loadProducts() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const title = card.querySelector('.product-title').textContent;
        const price = parseFloat(card.querySelector('.product-price').textContent.replace('$', ''));
        const description = card.querySelector('.product-description').textContent;
        const image = card.querySelector('.product-image img').src;
        const category = getCategoryFromTitle(title);
        const color = getColorFromImage(image); 
        const tags = getTagsFromTitle(title);

        products.push({
            element: card,
            title,
            price,
            description,
            image,
            category,
            color,
            tags
        });
    });
    filteredProducts = [...products]; 
}


function getCategoryFromTitle(title) {
    if (title.includes('Dinner Plate') || title.includes('Bowl')) return 'Dinnerware';
    if (title.includes('Ceramic') || title.includes('Vase')) return 'Ceramic';
    if (title.includes('Compote')) return 'Decor Art';
    return 'Gifts sets'; 
}


function getColorFromImage(src) {
    
    const colors = ['rgba(198, 155, 123, 1)', 'rgba(204, 216, 206, 1) ', 'rgba(180, 85, 93, 1)', 'rgba(155, 146, 161, 1)', '#2C2C2C', 'rgba(255, 255, 255, 1)'];
    return colors[Math.floor(Math.random() * colors.length)];
}


function getTagsFromTitle(title) {
    const allTags = ['Dinnerware', 'Ceramic', 'Furniture', 'Decor Art', 'Natural'];
    return allTags.filter(tag => title.toLowerCase().includes(tag.toLowerCase()));
}


function setupEventListeners() {
   
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    
    searchIcon.addEventListener('click', () => {
        alert('Search functionality not implemented yet.');
    });

  
    userIcon.addEventListener('click', () => {
        alert('User account functionality not implemented yet.');
    });

  
    heartIcon.addEventListener('click', () => {
        alert('Wishlist functionality not implemented yet.');
    });

  
    cartIcon.addEventListener('click', () => {
        showCart();
    });

    
    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });

  
    
    priceMinInput.addEventListener('input', applyFilters);
    priceMaxInput.addEventListener('input', applyFilters);

    
    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            dot.classList.toggle('selected');
            applyFilters();
        });
    });

  
    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            tag.classList.toggle('selected');
            applyFilters();
        });
    });


    sortDropdown.addEventListener('change', applySorting);

  
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const title = productCard.querySelector('.product-title').textContent;
            const price = parseFloat(productCard.querySelector('.product-price').textContent.replace('$', ''));
            addToCart({ title, price });
        });
    });
}


function applyFilters() {
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.nextElementSibling.textContent.trim());

    const minPrice = parseFloat(priceMinInput.value) || 0;
    const maxPrice = parseFloat(priceMaxInput.value) || Infinity;

    const selectedColors = Array.from(colorDots)
        .filter(dot => dot.classList.contains('selected'))
        .map(dot => dot.style.background);

    const selectedTags = Array.from(tags)
        .filter(tag => tag.classList.contains('selected'))
        .map(tag => tag.textContent);

    filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const priceMatch = product.price >= minPrice && product.price <= maxPrice;
        const colorMatch = selectedColors.length === 0 || selectedColors.includes(product.color);
        const tagMatch = selectedTags.length === 0 || selectedTags.some(tag => product.tags.includes(tag));

        return categoryMatch && priceMatch && colorMatch && tagMatch;
    });

    renderProducts();
    updateResultsCount();
}


function applySorting() {
    const sortBy = sortDropdown.value;
    if (sortBy === 'Sort by: Name') {
        filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'Sort by: Price (Low to High)') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Sort by: Price (High to Low)') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } 

    renderProducts();
}


function renderProducts() {
    productGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        productGrid.appendChild(product.element);
    });
}


function updateResultsCount() {
    resultsCount.textContent = `Showing ${filteredProducts.length} products`;
}

function addToCart(item) {
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${item.title} added to cart!`);
}


function updateCartCount() {
    const count = cart.length;
    cartIcon.textContent = `Cart (${count})`; 
  
}


function showCart() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
    } else {
        const cartItems = cart.map(item => `${item.title} - $${item.price}`).join('\n');
        alert(`Your Cart:\n${cartItems}\nTotal: $${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}`);
    }
}
