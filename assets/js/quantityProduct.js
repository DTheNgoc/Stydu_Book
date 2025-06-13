function increaseQuantity(button) {
    const input = button.parentElement.querySelector('.quantity-input');
    let currentValue = parseInt(input.value) || 1;
    input.value = currentValue + 1;
}

function decreaseQuantity(button) {
    const input = button.parentElement.querySelector('.quantity-input');
    let currentValue = parseInt(input.value) || 1;
    if (currentValue > 1) {
        input.value = currentValue - 1;
    }
}
