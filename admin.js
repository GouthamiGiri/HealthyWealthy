function loadOrders() {
    fetch('/api/orders')
        .then(r => r.json())
        .then(orders => {
            const tbody = document.getElementById('ordersBody');
            const empty = document.getElementById('emptyMsg');
            if (!orders || orders.length === 0) {
                tbody.innerHTML = '';
                empty.style.display = 'block';
                return;
            }
            empty.style.display = 'none';
            tbody.innerHTML = orders.map(o => {
                const items = o.items.map(i => `${i.name} x ${i.quantity} = ₹${i.price * i.quantity}`).join('<br>');
                const date = new Date(o.createdAt).toLocaleString();
                const status = o.status ? o.status.toLowerCase() : 'pending';
                const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);

                const getOption = (val, label) => `<option value="${val}" ${status === val ? 'selected' : ''}>${label}</option>`;

                const actions = `
                    <select class="status-select" onchange="updateStatus('${o.id}', this.value)">
                        ${getOption('pending', 'Pending')}
                        ${getOption('served', 'Served')}
                        ${getOption('completed', 'Completed')}
                    </select>
                `;

                return `<tr>
                    <td data-label="Order ID">${o.id}</td>
                    <td data-label="Customer">${o.name}</td>
                    <td data-label="Phone"><a href="tel:${o.phone}" class="phone-link">${o.phone}</a></td>
                    <td data-label="Payment">${o.paymentMethod}</td>
                    <td class="items-list" data-label="Items">${items}</td>
                    <td data-label="Total"><strong>₹${o.total}</strong></td>
                    <td data-label="Status"><span class="status-badge status-${status}">${statusLabel}</span></td>
                    <td data-label="Actions">${actions}</td>
                    <td data-label="Date">${date}</td>
                </tr>`;
            }).join('');
        })
        .catch(() => {
            document.getElementById('ordersBody').innerHTML = '';
            const empty = document.getElementById('emptyMsg');
            empty.style.display = 'block';
            empty.innerHTML = '<i class="fas fa-exclamation-triangle"></i><p>Could not load orders.</p>';
        });
}

function updateStatus(id, status) {
    fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
    })
        .then(r => r.json())
        .then(data => {
            if (data.success) loadOrders();
            else alert(data.message || 'Failed to update');
        })
        .catch(() => alert('Failed to update order'));
}

// Initial Load
document.addEventListener('DOMContentLoaded', loadOrders);
