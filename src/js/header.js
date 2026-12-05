
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }
}
fetch("./layout/header.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Header file not found");
        }
        return response.text();
    })
    .then(data => {
        document.getElementById("header").innerHTML = data;

        // Update cart count after header loads
        updateCartCount();
    })
    .catch(error => {
        console.error("Header loading error:", error);
    });

// Update when cart changes in another tab
window.addEventListener("storage", updateCartCount);
//localStorage.removeItem("cart");
