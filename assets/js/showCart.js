function themGioHang(tenSanPham, giaSanPham, soLuong, hinhAnh, tongSoSP) {
    const modal = document.getElementById('cartModal');
    if (!modal) return;
    
    hinhAnh = '../../assets/images/products/Harry-Potter-va-hoang-tu-lai-Tap-6-2022.webp';
    
    // Cập nhật nội dung trong modal
    const productName = modal.querySelector('.modal-body .fw-bold.mb-1');
    const productPrice = modal.querySelector('.modal-body .text-danger');
    const productImg = modal.querySelector('.modal-body img');
    const cartInfo = modal.querySelector('.modal-body .text-muted');

    if (productName) productName.innerText = tenSanPham;
    if (productPrice) productPrice.innerText = giaSanPham;
    if (productImg) productImg.src = hinhAnh;
    if (cartInfo) cartInfo.innerHTML = `Giỏ hàng của bạn hiện có <strong>${tongSoSP}</strong> sản phẩm`;

    // Hiển thị modal
    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
}
