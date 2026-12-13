export function getTotalItems(cart) {
    return cart.reduce((total, product) => total + product.quantity, 0);
}

export function getTotalPrice(cart) {
    return cart.reduce(
        (total, product) => total + product.price * product.quantity,
        0,
    );
}
