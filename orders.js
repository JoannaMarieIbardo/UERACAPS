document.addEventListener('DOMContentLoaded', function() {
    if (typeof loadOrdersPage === 'function') {
        loadOrdersPage();
    } else {
        // If script.js loaded currentUser and helpers, run our loader
        loadOrdersPage();
    }
});

function loadOrdersPage() {
    const orders = JSON.parse(localStorage.getItem('ueraOrders')) || [];
    const currentUser = JSON.parse(localStorage.getItem('ueraCurrentUser')) || null;
    const ordersList = document.getElementById('ordersList');

    if (!ordersList) return;

    // Filter orders by logged-in user if available
    const myOrders = currentUser ? orders.filter(o => o.userId === currentUser.id || (o.customer && o.customer.email === currentUser.email)) : orders;

    if (myOrders.length === 0) {
        ordersList.innerHTML = '<p class="empty-cart">No orders found.</p>';
        return;
    }

    let html = '';
    myOrders.slice().reverse().forEach(order => {
        const date = new Date(order.orderDate).toLocaleString();
        const total = order.total !== undefined ? order.total : (order.subtotal || 0);
        html += `
            <div class="order-card">
                <div class="order-card-header">
                    <div>
                        <strong>Ref:</strong> ${order.referenceNumber}<br>
                        <small>${date}</small>
                    </div>
                    <div class="order-meta">
                        <div class="order-status">${order.status}</div>
                        <div class="order-total">₱${Number(total).toLocaleString('en-PH', {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
                        <button class="view-details-btn" onclick="showOrderDetails('${order.referenceNumber}')">View Details</button>
                    </div>
                </div>
            </div>
        `;
    });

    ordersList.innerHTML = html;
}

function showOrderDetails(ref) {
    const orders = JSON.parse(localStorage.getItem('ueraOrders')) || [];
    const order = orders.find(o => o.referenceNumber === ref);
    if (!order) return;

    const modal = document.getElementById('orderModal');
    const details = document.getElementById('orderDetails');
    const closeBtn = document.getElementById('orderModalClose');

    let itemsHtml = '';
    order.items.forEach(it => {
        itemsHtml += `<div class="order-item-row"><img src="${it.image}" alt="${it.name}"><div><strong>${it.name}</strong><div>Qty: ${it.quantity} × ₱${Number(it.price).toLocaleString('en-PH')}</div></div><div class="order-item-line-total">₱${(it.price * it.quantity).toLocaleString('en-PH')}</div></div>`;
    });

    let trackingHtml = '';
    if (order.tracking && order.tracking.length) {
        trackingHtml = '<ul class="tracking-list">' + order.tracking.map(t => `<li><strong>${t.status}</strong> — <small>${new Date(t.timestamp).toLocaleString()}</small> ${t.note ? (' - ' + t.note) : ''}</li>`).join('') + '</ul>';
    }

    // Build shipping address string
    const ship = order.shipping || {};
    const addressParts = [ship.address, ship.city, ship.state, ship.zipCode, ship.country].filter(Boolean);
    const shippingAddress = addressParts.join(', ');

    details.innerHTML = `
        <p><strong>Reference:</strong> ${order.referenceNumber}</p>
        <p><strong>Date:</strong> ${new Date(order.orderDate).toLocaleString()}</p>
        <p><strong>Customer:</strong> ${order.customer ? order.customer.name : ''} — ${order.customer ? order.customer.phone : ''}</p>
        <p><strong>Shipping Address:</strong> ${shippingAddress}</p>
        <p><strong>Payment Method:</strong> ${order.paymentLabel || order.paymentMethod || 'N/A'}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <h4>Items</h4>
        ${itemsHtml}
        <h4>Summary</h4>
        <p>Subtotal: ₱${Number(order.subtotal).toLocaleString('en-PH', {minimumFractionDigits:2, maximumFractionDigits:2})}</p>
        <p>VAT: ₱${Number(order.vat || 0).toLocaleString('en-PH', {minimumFractionDigits:2, maximumFractionDigits:2})}</p>
        <p><strong>Total: ₱${Number(order.total || order.subtotal).toLocaleString('en-PH', {minimumFractionDigits:2, maximumFractionDigits:2})}</strong></p>
    `;

    modal.style.display = 'block';

    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
}
