const products = [
    
    {
        id: 1,
        name: "Classic Ball Cap",
        category: "ball-cap",
        basePrice: 1399,
        colors: {
            black: { price: 1399, image: "classic-ball-cap-black.jpg" },
            red: { price: 1399, image: "classic-ball-cap-red.jpg" },
            white: { price: 1399, image: "classic-ball-cap-white.jpg" }
        }
    },
    {
        id: 2,
        name: "Premium Ball Cap",
        category: "ball-cap",
        basePrice: 1679,
        colors: {
            black: { price: 1679, image: "premium-ball-cap-black.jpg" },
            red: { price: 1679, image: "premium-ball-cap-red.jpg" },
            white: { price: 1679, image: "premium-ball-cap-white.jpg" }
        }
    },
    {
        id: 3,
        name: "Cotton Ball Cap",
        category: "ball-cap",
        basePrice: 1287,
        colors: {
            black: { price: 1287, image: "texturedblack.jpg" },
            red: { price: 1287, image: "texturedred.jpg" },
            white: { price: 1287, image: "texturedwhite.jpg" }
        }
    },
    {
        id: 4,
        name: "Sport Ball Cap",
        category: "ball-cap",
        basePrice: 1511,
        colors: {
            black: { price: 1511, image: "sport-ball-cap-black.jpg" },
            red: { price: 1511, image: "sport-ball-cap-red.jpg" },
            white: { price: 1511, image: "sport-ball-cap-white.jpg" }
        }
    },
    // Close Caps
    {
        id: 5,
        name: "Vintage Close Cap",
        category: "close-cap",
        basePrice: 1959,
        colors: {
            black: { price: 1959, image: "vintage-close-cap-black.jpg" },
            red: { price: 1959, image: "vintage-close-cap-red.jpg" },
            white: { price: 1959, image: "vintage-close-cap-white.jpg" }
        }
    },
    {
        id: 6,
        name: "Urban Close Cap",
        category: "close-cap",
        basePrice: 1847,
        colors: {
            black: { price: 1847, image: "urban-close-cap-black.jpg" },
            red: { price: 1847, image: "urban-close-cap-red.jpg" },
            white: { price: 1847, image: "urban-close-cap-white.jpg" }
        }
    },
    {
        id: 7,
        name: "Streetwear Close Cap",
        category: "close-cap",
        basePrice: 1791,
        colors: {
            black: { price: 1791, image: "streetwear-close-cap-black.jpg" },
            red: { price: 1791, image: "streetwear-close-cap-red.jpg" },
            white: { price: 1791, image: "streetwear-close-cap-white.jpg" }
        }
    },
    {
        id: 8,
        name: "Classic Close Cap",
        category: "close-cap",
        basePrice: 1903,
        colors: {
            black: { price: 1903, image: "classic-close-cap-black.jpg" },
            red: { price: 1903, image: "classic-close-cap-red.jpg" },
            white: { price: 1903, image: "classic-close-cap-white.jpg" }
        }
    },
    // Trucker Caps
    {
        id: 9,
        name: "Mesh Trucker Cap",
        category: "trucker-cap",
        basePrice: 1567,
        colors: {
            black: { price: 1567, image: "mesh-trucker-cap-black.jpg" },
            red: { price: 1567, image: "mesh-trucker-cap-red.jpg" },
            white: { price: 1567, image: "mesh-trucker-cap-white.jpg" }
        }
    },
    {
        id: 10,
        name: "Retro Trucker Cap",
        category: "trucker-cap",
        basePrice: 1623,
        colors: {
            black: { price: 1623, image: "retrotruckercap-black.jpg" },
            red: { price: 1623, image: "retrotruckercap-red.jpg" },
            white: { price: 1623, image: "retrotruckercap-white.jpg" }
        }
    },
    {
        id: 11,
        name: "Vintage Trucker Cap",
        category: "trucker-cap",
        basePrice: 1679,
        colors: {
            black: { price: 1679, image: "vintage-trucker-cap-black.jpg" },
            red: { price: 1679, image: "vintage-trucker-cap-red.jpg" },
            white: { price: 1679, image: "vintage-trucker-cap-white.jpg" }
        }
    },
    {
        id: 12,
        name: "Classic Trucker Cap",
        category: "trucker-cap",
        basePrice: 1511,
        colors: {
            black: { price: 1511, image: "classic-trucker-cap-black.jpg" },
            red: { price: 1511, image: "classic-trucker-cap-red.jpg" },
            white: { price: 1511, image: "classic-trucker-cap-white.jpg" }
        }
    },
    // Snapbacks
    {
        id: 13,
        name: "Pro Snapback",
        category: "snapback",
        basePrice: 2015,
        colors: {
            black: { price: 2015, image: "pro-snapback-black.jpg" },
            red: { price: 2015, image: "pro-snapback-red.jpg" },
            white: { price: 2015, image: "pro-snapback-white.jpg" }
        }
    },
    {
        id: 14,
        name: "Urban Snapback",
        category: "snapback",
        basePrice: 1959,
        colors: {
            black: { price: 1959, image: "urban-snapback-black.jpg" },
            red: { price: 1959, image: "urban-snapback-red.jpg" },
            white: { price: 1959, image: "urban-snapback-white.jpg" }
        }
    },
    {
        id: 15,
        name: "Street Snapback",
        category: "snapback",
        basePrice: 2071,
        colors: {
            black: { price: 2071, image: "starblack.jpg" },
            red: { price: 2071, image: "starred.jpg" },
            white: { price: 2071, image: "starwhite.jpg" }
        }
    },
    {
        id: 16,
        name: "Sport Snapback",
        category: "snapback",
        basePrice: 1903,
        colors: {
            black: { price: 1903, image: "sport-snapback-black.jpg" },
            red: { price: 1903, image: "sport-snapback-red.jpg" },
            white: { price: 1903, image: "sport-snapback-white.jpg" }
        }
    },
    // Fitted Caps
    {
        id: 17,
        name: "Premium Fitted Cap",
        category: "fitted",
        basePrice: 2407,
        colors: {
            black: { price: 2407, image: "premium-fitted-cap-black.jpg" },
            red: { price: 2407, image: "premium-fitted-cap-red.jpg" },
            white: { price: 2407, image: "premium-fitted-cap-white.jpg" }
        }
    },
    {
        id: 18,
        name: "Pro Fitted Cap",
        category: "fitted",
        basePrice: 2519,
        colors: {
            black: { price: 2519, image: "pro-fitted-cap-black.jpg" },
            red: { price: 2519, image: "pro-fitted-cap-red.jpg" },
            white: { price: 2519, image: "pro-fitted-cap-white.jpg" }
        }
    },
    {
        id: 19,
        name: "Elite Fitted Cap",
        category: "fitted",
        basePrice: 2631,
        colors: {
            black: { price: 2631, image: "elite-fitted-cap-black.jpg" },
            red: { price: 2631, image: "elite-fitted-cap-red.jpg" },
            white: { price: 2631, image: "elite-fitted-cap-white.jpg" }
        }
    },
    {
        id: 20,
        name: "Classic Fitted Cap",
        category: "fitted",
        basePrice: 2351,
        colors: {
            black: { price: 2351, image: "classic-fitted-cap-black.jpg" },
            red: { price: 2351, image: "classic-fitted-cap-red.jpg" },
            white: { price: 2351, image: "classic-fitted-cap-white.jpg" }
        }
    }
];


let selectedColors = {};

let displayedProducts = [...products];
let currentFilters = {
    categories: [],
    colors: [],
    priceRanges: []
};


document.addEventListener('DOMContentLoaded', function() {
    
    products.forEach(product => {
        selectedColors[product.id] = 'black';
    });
    loadProducts(products);
});


function loadProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
       
        const currentColor = selectedColors[product.id] || 'black';
        const colorData = product.colors[currentColor];
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${colorData.image}" alt="${product.name}" id="product-img-${product.id}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${formatCategory(product.category)}</p>
                
                <div class="color-selector">
                    <span class="color-label">COLOR:</span>
                    <div class="color-options">
                        <button class="color-btn ${currentColor === 'black' ? 'active' : ''}" 
                                data-color="black" 
                                onclick="changeProductColor(${product.id}, 'black')"
                                style="background-color: #000; border: 2px solid #000;">
                        </button>
                        <button class="color-btn ${currentColor === 'red' ? 'active' : ''}" 
                                data-color="red" 
                                onclick="changeProductColor(${product.id}, 'red')"
                                style="background-color: #DC143C; border: 2px solid #DC143C;">
                        </button>
                        <button class="color-btn ${currentColor === 'white' ? 'active' : ''}" 
                                data-color="white" 
                                onclick="changeProductColor(${product.id}, 'white')"
                                style="background-color: #fff; border: 2px solid #000;">
                        </button>
                    </div>
                </div>
                
                <div class="product-footer">
                    <span class="product-price" id="product-price-${product.id}">₱${colorData.price.toLocaleString('en-PH')}</span>
                    <button class="add-to-cart-btn" onclick="addToCartWithColor(${product.id})">ADD TO CART</button>
                </div>
            </div>
        `;
        grid.appendChild(productCard);
    });
}


function changeProductColor(productId, color) {
    
    selectedColors[productId] = color;
    
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const colorData = product.colors[color];
    
    
    const imgElement = document.getElementById(`product-img-${productId}`);
    if (imgElement) {
        imgElement.src = colorData.image;
    }
    
   
    const priceElement = document.getElementById(`product-price-${productId}`);
    if (priceElement) {
        priceElement.textContent = `₱${colorData.price.toLocaleString('en-PH')}`;
    }
    
    
    const productCard = imgElement.closest('.product-card');
    const colorButtons = productCard.querySelectorAll('.color-btn');
    colorButtons.forEach(btn => {
        if (btn.dataset.color === color) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}


function formatCategory(category) {
    return category.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}


function applyFilters() {
    
    const categoryCheckboxes = document.querySelectorAll('input[type="checkbox"][value="ball-cap"], input[type="checkbox"][value="close-cap"], input[type="checkbox"][value="trucker-cap"], input[type="checkbox"][value="snapback"], input[type="checkbox"][value="fitted"]');
    currentFilters.categories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    
    const colorCheckboxes = document.querySelectorAll('input[type="checkbox"][value="black"], input[type="checkbox"][value="white"], input[type="checkbox"][value="red"], input[type="checkbox"][value="blue"], input[type="checkbox"][value="green"], input[type="checkbox"][value="gray"], input[type="checkbox"][value="navy"], input[type="checkbox"][value="brown"]');
    currentFilters.colors = Array.from(colorCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    
    const priceCheckboxes = document.querySelectorAll('input[type="checkbox"][value="0-1200"], input[type="checkbox"][value="1200-1600"], input[type="checkbox"][value="1600-2000"], input[type="checkbox"][value="2000-2500"], input[type="checkbox"][value="2500-5000"]');
    currentFilters.priceRanges = Array.from(priceCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

    
    displayedProducts = products.filter(product => {
        
        if (currentFilters.categories.length > 0 && !currentFilters.categories.includes(product.category)) {
            return false;
        }

        
        if (currentFilters.colors.length > 0 && !currentFilters.colors.includes(product.color)) {
            
        }

        
        if (currentFilters.priceRanges.length > 0) {
            let matchesPrice = false;
            currentFilters.priceRanges.forEach(range => {
                const [min, max] = range.split('-').map(Number);
                
                if (product.basePrice >= min && product.basePrice <= max) {
                    matchesPrice = true;
                }
            });
            if (!matchesPrice) return false;
        }

        return true;
    });

    loadProducts(displayedProducts);
}


function resetFilters() {
    const checkboxes = document.querySelectorAll('.filters input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    currentFilters = {
        categories: [],
        colors: [],
        priceRanges: []
    };
    displayedProducts = [...products];
    loadProducts(displayedProducts);
}


function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;

    
    displayedProducts.sort((a, b) => {
        switch(sortValue) {
            case 'price-low':
                return a.basePrice - b.basePrice;
            case 'price-high':
                return b.basePrice - a.basePrice;
            case 'name-az':
                return a.name.localeCompare(b.name);
            case 'name-za':
                return b.name.localeCompare(a.name);
            default:
                return a.id - b.id;
        }
    });

    loadProducts(displayedProducts);
}


function getProductById(id) {
    
    return products.find(p => p.id === Number(id));
}