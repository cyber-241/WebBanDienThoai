let cartItems = [
    { id: 1, name: 'iPhone 11', màu: 'Màu trắng', price: 11000000, sl: 1, image: 'Images/ip1.png' },
    { id: 2, name: 'iPhone 12', màu: 'Màu xanh', price: 19000000, sl: 1, image: 'Images/ip2.png' },
    { id: 3, name: 'Ốp lưng điện thoại', màu: 'Màu đen', price: 50000, sl: 2, image: 'Images/case.jfif' }
];

function formatPrice(price) {
    return price.toLocaleString('vi-VN');
}

function renderCartItems() {
    const tableBody = document.getElementById('cartTableBody');
    if (cartItems.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Giỏ hàng trống</td></tr>';
        updateTotal();
        return;
    }
    tableBody.innerHTML = cartItems.map(item => `
                        <tr>
                            <td>
                                <div class="d-flex align-items-center">
                                    <img src="${item.image}" class="product-img me-3">
                                    <div>
                                        <div class="fw-bold">${item.name}</div>
                                        <small class="text-muted">${item.màu}</small>
                                    </div>
                                </div>
                            </td>
                            <td class="fw-bold">${formatPrice(item.price)} đồng</td>
                            <td class="fw-bold">${item.sl}</td>
                            <td>
                                <button class="btn btn-sm btn-outline-danger" onclick="removeItem(${item.id})">
                                    🗑️ Xóa
                                </button>
                            </td>
                        </tr>
                    `).join('');
    updateTotal();
}

function removeItem(itemId) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
        cartItems = cartItems.filter(item => item.id !== itemId);
        renderCartItems();
    }
}

function updateTotal() {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.sl), 0);
    document.getElementById('total').textContent = `${formatPrice(total)} đồng`;
}

function continueShoppings() {
    window.location.href = 'giaodien.html';
}

function completeOrder() {
    const form = document.getElementById('contactForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    if (cartItems.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }

    alert('Đặt hàng thành công!\nCảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ với bạn sớm nhất.');
    window.location.href = 'homepage.html';
}
document.addEventListener('DOMContentLoaded', renderCartItems);