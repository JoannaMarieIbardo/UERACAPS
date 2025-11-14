let cart = JSON.parse(localStorage.getItem('ueraCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('ueraCurrentUser')) || null;
let users = JSON.parse(localStorage.getItem('ueraUsers')) || [];


document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateLoginButton();
    
    
    if (window.location.pathname.includes('checkout.html')) {
        loadCheckout();
    }
});


function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.querySelectorAll('.auth-tab')[1].classList.remove('active');
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.auth-tab')[0].classList.remove('active');
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
        alert("No account registered. Please register first.");
        showRegister();
        return;
    }

    if (email === savedUser.email && password === savedUser.password) {
        alert("Login successful!");
        // redirect if needed
        // window.location.href = "shop.html";
    } else {
        alert("Incorrect email or password.");
    }
}


function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
  
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
  
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        password: password,
        isNewUser: true,
        registeredDate: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('ueraUsers', JSON.stringify(users));
    
   
    currentUser = newUser;
    localStorage.setItem('ueraCurrentUser', JSON.stringify(currentUser));
    
    alert('Registration successful! Welcome to UERA!');
    window.location.href = 'shop.html';
}

function logout() {
    currentUser = null;
    localStorage.removeItem('ueraCurrentUser');
    alert('Logged out successfully');
    window.location.href = 'index.html';
}

function updateLoginButton() {
    const loginBtns = document.querySelectorAll('.login-btn');
    loginBtns.forEach(btn => {
        if (currentUser) {
            btn.textContent = 'Logout';
            btn.onclick = logout;
        } else {
            btn.textContent = 'Login';
            btn.onclick = () => window.location.href = 'login.html';
        }
    });
}


function addToCart(productId) {
   
    const product = getProductById(productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    alert('Added to cart!');
}

function addToCartWithColor(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    
    const selectedColor = selectedColors[productId] || 'black';
    const colorData = product.colors[selectedColor];
    
  
    const cartItemId = `${productId}-${selectedColor}`;
    

    const existingItem = cart.find(item => item.cartItemId === cartItemId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            cartItemId: cartItemId, 
            name: `${product.name} - ${selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)}`,
            price: colorData.price,
            image: colorData.image,
            color: selectedColor,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    alert('Added to cart!');
}

function removeFromCart(cartItemId) {
    const itemIndex = cart.findIndex(item => {
        return item.cartItemId === cartItemId || item.id === parseInt(cartItemId);
    });
    
    if (itemIndex !== -1) {
        cart.splice(itemIndex, 1);
        saveCart();
        updateCartCount();
        displayCartItems();
    }
}

function updateQuantity(cartItemId, change) {
    const item = cart.find(item => {
        return item.cartItemId === cartItemId || item.id === parseInt(cartItemId);
    });
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            saveCart();
            displayCartItems();
        }
    }
}

function saveCart() {
    localStorage.setItem('ueraCart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(el => el.textContent = count);
}

function openCart() {
    displayCartItems();
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}


function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        // Clear any saved selection when cart is empty
        localStorage.removeItem('ueraCartSelection');
        return;
    }
    
    let html = '';
    let total = 0;
    
    // Load saved selection (array of identifiers) if present
    const savedSelection = JSON.parse(localStorage.getItem('ueraCartSelection')) || null;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const identifier = item.cartItemId || item.id;
        const isChecked = savedSelection ? savedSelection.includes(String(identifier)) : true;

        html += `
            <div class="cart-item">
                <label class="cart-select-label">
                    <input type="checkbox" class="cart-select" data-id="${identifier}" ${isChecked ? 'checked' : ''}>
                </label>
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">₱${item.price.toLocaleString('en-PH')}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${identifier}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${identifier}', 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart('${identifier}')">&times;</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;

    // Wire up select-all checkbox and keep it synced with item checkboxes
    const selectAllEl = document.getElementById('cartSelectAll');
    const itemCheckboxes = Array.from(document.querySelectorAll('#cartItems .cart-select'));

    // Helper to compute selected total and update display
    function updateSelectedTotal() {
        const checkedEls = itemCheckboxes.filter(cb => cb.checked);
        let selectedTotal = 0;
        checkedEls.forEach(cb => {
            const id = cb.getAttribute('data-id');
            const cartItem = cart.find(it => String(it.cartItemId || it.id) === String(id));
            if (cartItem) selectedTotal += cartItem.price * cartItem.quantity;
        });

        cartTotal.textContent = selectedTotal.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    if (selectAllEl) {
        // If all items are checked by default, selectAll should be checked
        selectAllEl.checked = itemCheckboxes.length > 0 && itemCheckboxes.every(cb => cb.checked);

        selectAllEl.addEventListener('change', () => {
            itemCheckboxes.forEach(cb => cb.checked = selectAllEl.checked);
            saveSelection();
            updateSelectedTotal();
        });
    }

    // When any item checkbox changes, update selectAll state and total
    itemCheckboxes.forEach(cb => cb.addEventListener('change', () => {
        if (selectAllEl) selectAllEl.checked = itemCheckboxes.every(c => c.checked);
        saveSelection();
        updateSelectedTotal();
    }));

    // Initialize displayed total based on current selection
    updateSelectedTotal();

    // Save selection helper
    function saveSelection() {
        const checkedIds = itemCheckboxes.filter(c => c.checked).map(c => c.getAttribute('data-id'));
        localStorage.setItem('ueraCartSelection', JSON.stringify(checkedIds));
    }
}
    
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Collect selected items from the cart modal
    const checkedEls = Array.from(document.querySelectorAll('#cartItems .cart-select:checked'));
    if (checkedEls.length === 0) {
        alert('Please select at least one item to checkout');
        return;
    }

    const selectedIds = checkedEls.map(el => el.getAttribute('data-id'));

    // Build selected items array from current cart
    const selectedItems = cart.filter(item => {
        const identifier = item.cartItemId || String(item.id);
        return selectedIds.includes(String(identifier));
    });

    if (selectedItems.length === 0) {
        alert('No valid items selected for checkout');
        return;
    }

    // Save selected items for checkout page to consume
    localStorage.setItem('ueraCheckoutCart', JSON.stringify(selectedItems));

    if (!currentUser) {
        alert('Please login or register to proceed to checkout');
        window.location.href = 'login.html';
        return;
    }

    window.location.href = 'checkout.html';
}


function loadCheckout() {
    
    if (!currentUser) {
        alert('Please login to continue');
        window.location.href = 'login.html';
        return;
    }
    
    
    // If user selected specific items to checkout, use those
    const checkoutCart = JSON.parse(localStorage.getItem('ueraCheckoutCart')) || cart;
    if (checkoutCart.length === 0) {
        alert('Your cart is empty!');
        window.location.href = 'shop.html';
        return;
    }
    
   
    const userWelcome = document.getElementById('userWelcome');
    if (userWelcome) {
        userWelcome.textContent = `Welcome, ${currentUser.name}!`;
    }
    
    
    document.getElementById('fullName').value = currentUser.name || '';
    document.getElementById('email').value = currentUser.email || '';
    document.getElementById('phone').value = currentUser.phone || '';
    
    
    if (currentUser.isNewUser) {
        document.getElementById('newUserVoucher').style.display = 'block';
    }
    
    
    loadOrderItems();
    updateOrderSummary();
}

function loadOrderItems() {
    const orderItemsContainer = document.getElementById('orderItems');
    let html = '';
    // Use selected checkout cart if available, otherwise full cart
    const currentCart = JSON.parse(localStorage.getItem('ueraCheckoutCart')) || cart;

    currentCart.forEach(item => {
        html += `
            <div class="order-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="order-item-details">
                    <h4>${item.name}</h4>
                    <p>Qty: ${item.quantity} × ₱${item.price.toLocaleString('en-PH')}</p>
                </div>
                <span class="order-item-total">₱${(item.price * item.quantity).toLocaleString('en-PH')}</span>
            </div>
        `;
    });
    
    orderItemsContainer.innerHTML = html;
}

function updateOrderSummary() {
    const currentCart = JSON.parse(localStorage.getItem('ueraCheckoutCart')) || cart;
    const subtotal = currentCart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    
    const selectedVoucherEl = document.querySelector('input[name="voucher"]:checked');
    const selectedVoucher = selectedVoucherEl ? selectedVoucherEl.value : ''; 
    
    let discountPercent = 0;
    let discountAmount = 0;
    
    if (selectedVoucher === 'new25') {
        discountPercent = 25;
    } else if (selectedVoucher === 'save20') {
        discountPercent = 20;
    }
    
    discountAmount = subtotal * (discountPercent / 100);
    const afterDiscount = subtotal - discountAmount;
    const vat = afterDiscount * 0.12; 
    const total = afterDiscount + vat;
    
   
    document.getElementById('subtotal').textContent = subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    const discountRow = document.getElementById('discountRow');
    if (discountRow) {
        if (discountPercent > 0) {
            discountRow.style.display = 'flex';
            
            const discountPercentEl = document.getElementById('discountPercent');
            if (discountPercentEl) discountPercentEl.textContent = discountPercent;
            
            document.getElementById('discountAmount').textContent = discountAmount.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        } else {
            discountRow.style.display = 'none';
        }
    }
    
    document.getElementById('vat').textContent = vat.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    document.getElementById('total').textContent = total.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function placeOrder() {
    
    const form = document.getElementById('checkoutForm');
    if (!form || !form.checkValidity()) {
        if (form) form.reportValidity();
        return;
    }
    
  
    const selectedVoucherEl = document.querySelector('input[name="voucher"]:checked');
    const selectedVoucher = selectedVoucherEl ? selectedVoucherEl.value : 'none'; 
    
    // Determine selected payment method from form - try multiple selectors to ensure we get it
    let paymentEl = document.querySelector('input[name="paymentMethod"]:checked');
    
    // If not found, try to get all payment method inputs and find the checked one
    if (!paymentEl) {
        const allPaymentInputs = document.querySelectorAll('input[name="paymentMethod"]');
        for (let input of allPaymentInputs) {
            if (input.checked) {
                paymentEl = input;
                break;
            }
        }
    }
    
    // Fallback: check if COD is checked (it's the default)
    if (!paymentEl) {
        const codInput = Array.from(document.querySelectorAll('input[name="paymentMethod"]')).find(el => el.value === 'cod');
        if (codInput && codInput.checked) {
            paymentEl = codInput;
        }
    }
    
    let paymentMethod = 'cod';
    let paymentLabel = 'Cash on Delivery (COD)';
    
    if (paymentEl && paymentEl.value) {
        paymentMethod = paymentEl.value;
    }
    
    const paymentMethodLabels = {
        'cod': 'Cash on Delivery (COD)',
        'gcash': 'GCash',
        'paymaya': 'PayMaya',
        'maya': 'Maya (Dragonpay)',
        'visa': 'Visa',
        'mastercard': 'Mastercard',
        'bpi': 'BPI Bank Transfer/Online Banking'
    };
    paymentLabel = paymentMethodLabels[paymentMethod] || paymentMethod;

    // Use selected items if present
    const selectedCart = JSON.parse(localStorage.getItem('ueraCheckoutCart')) || cart;

    const orderData = {
        referenceNumber: 'UERA-' + Date.now(),
        customer: {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value
        },
        shipping: {
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value,
            country: document.getElementById('country').value
        },
        items: selectedCart,
        voucher: selectedVoucher,
        subtotal: selectedCart.reduce((total, item) => total + (item.price * item.quantity), 0),
        // Track order status and history for order tracker
        status: 'Processing',
        tracking: [
            { status: 'Processing', timestamp: new Date().toISOString(), note: 'Order received' }
        ],
        userId: currentUser ? currentUser.id : null,
        orderNotes: document.getElementById('orderNotes').value,
        paymentMethod: paymentMethod,
        paymentLabel: paymentLabel,
        orderDate: new Date().toISOString()
    };
    
   
    let discountPercent = 0;
    
    if (selectedVoucher === 'new25') {
        discountPercent = 25;
    } else if (selectedVoucher === 'save20') {
        discountPercent = 20;
    }
    
    const discountAmount = orderData.subtotal * (discountPercent / 100);
    const afterDiscount = orderData.subtotal - discountAmount;
    const vat = afterDiscount * 0.12;
    const total = afterDiscount + vat;
    
    orderData.discount = discountAmount;
    orderData.vat = vat;
    orderData.total = total;
    
  
    if (selectedVoucher === 'new25' && currentUser && currentUser.isNewUser) {
        currentUser.isNewUser = false;
        localStorage.setItem('ueraCurrentUser', JSON.stringify(currentUser));
        
      
        const userIndex = users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].isNewUser = false;
            localStorage.setItem('ueraUsers', JSON.stringify(users));
        }
    }
    
   
    let orders = JSON.parse(localStorage.getItem('ueraOrders')) || [];
    orders.push(orderData);
    localStorage.setItem('ueraOrders', JSON.stringify(orders));
    
    // Remove ordered items from main cart if checkout was for selected items
    const selectedIds = (selectedCart || []).map(it => it.cartItemId || String(it.id));
    cart = cart.filter(mainItem => {
        const identifier = mainItem.cartItemId || String(mainItem.id);
        return !selectedIds.includes(String(identifier));
    });
    saveCart();
    updateCartCount();

    // Clean up temporary checkout selection
    localStorage.removeItem('ueraCheckoutCart');
    // Clear persisted cart checkbox selection
    localStorage.removeItem('ueraCartSelection');
    
   
    document.getElementById('referenceNumber').textContent = orderData.referenceNumber;
    document.getElementById('confirmationModal').style.display = 'block';
}


function submitContactForm(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}


window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const confirmModal = document.getElementById('confirmationModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === confirmModal) {
        confirmModal.style.display = 'none';
        window.location.href = 'index.html';
    }
}
