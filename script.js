const products = [
    { id: 1, name: "Laptop", price: 999, category: "electronics", icon: "💻" },
    { id: 2, name: "T-Shirt", price: 25, category: "clothing", icon: "👕" },
    { id: 3, name: "Novel", price: 15, category: "books", icon: "📚" },
    { id: 4, name: "Smartphone", price: 699, category: "electronics", icon: "📱" },
    { id: 5, name: "Jeans", price: 80, category: "clothing", icon: "👖" },
    { id: 6, name: "Cookbook", price: 30, category: "books", icon: "📖" },
    { id: 7, name: "Headphones", price: 150, category: "electronics", icon: "🎧" },
    { id: 8, name: "Jacket", price: 120, category: "clothing", icon: "🧥" }
];

let filteredProducts = [...products];

function renderProducts(productsToRender) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">₹${product.price}</div>
            <div class="product-category">${product.category}</div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = document.getElementById('priceFilter').value;
    
    filteredProducts = [...products];
    
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }
    
    if (priceFilter === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (priceFilter === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    renderProducts(filteredProducts);
}

document.getElementById('categoryFilter').addEventListener('change', filterProducts);
document.getElementById('priceFilter').addEventListener('change', filterProducts);

renderProducts(products);