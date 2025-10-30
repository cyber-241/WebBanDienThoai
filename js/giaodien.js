let currentPrice = 26990000;
let selectedColorName = 'Đen Titan';
let selectedStorageName = '128GB';

function thongBao() {
    alert("Tính năng tìm kiếm sẽ được thêm vào sau!");
}

// Đã thêm tham số 'event'
function changeImage(src, event) {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    mainImage.src = src;

    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    // Thay đổi: Sử dụng event.currentTarget được truyền vào
    event.currentTarget.classList.add('active');
}

function selectColor(element) {
    const colorOptions = document.querySelectorAll('.color-option');
    const colorName = element.getAttribute('data-color');
    colorOptions.forEach(option => option.classList.remove('active'));
    element.classList.add('active');
    selectedColorName = colorName;
    document.getElementById('selectedColor').textContent = colorName;
}

function selectStorage(element, price) {
    const storageOptions = document.querySelectorAll('.storage-option');
    const storageName = element.getAttribute('data-storage');

    storageOptions.forEach(option => option.classList.remove('active'));

    element.classList.add('active');
    const priceCleaned = price.replace(/\./g, '');
    currentPrice = Number(priceCleaned);
    selectedStorageName = storageName;

    const priceElement = document.querySelector('.price');
    priceElement.textContent = (currentPrice).toLocaleString('vi-VN') + ' VNĐ';
}


function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    let currentQuantity = parseInt(quantityInput.value);

    if (isNaN(currentQuantity)) {
        currentQuantity = 1;
    }

    currentQuantity += delta;

    if (currentQuantity < 1) currentQuantity = 1;
    if (currentQuantity > 10) currentQuantity = 10;

    quantityInput.value = currentQuantity;
}


function addToCart() {
    const quantity = document.getElementById('quantity').value;
    const message = `Đã thêm ${quantity} sản phẩm ${selectedColorName} ${selectedStorageName} vào giỏ hàng!`;
    alert(message);
}

function buyNow() {
    const message = `Chuyển hướng đến trang thanh toán...`;
    alert(message);
    window.location.href = 'giohang.html';
}

function ToiGioHang() {
    window.location.href = 'giohang.html';
}