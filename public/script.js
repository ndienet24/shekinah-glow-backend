let cart = [];

function addToCart(product, price) {
    cart.push({product, price});
    alert(product + " added to cart!");
}

function checkoutWhatsApp() {
    let message = "Hello Shekinah Glow, I would like to order:%0A";
    let total = 0;

    cart.forEach(item => {
        message += "- " + item.product + " (R" + item.price + ")%0A";
        total += item.price;
    });

    message += "%0ATotal: R" + total;

    window.open("https://wa.me/27825595362?text=" + message);
}
