
// Get cart products from localStorage
function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("cart") || "[]");
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

// Save cart
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Render all cart products
function renderCart() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    const cart = getCart();

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 text-gray-500">
                <i class="fas fa-shopping-cart text-4xl mb-3"></i>
                <p>Your cart is empty.</p>
            </div>
        `;
    }

    cart.forEach(item => {
        const row = document.createElement("div");

        row.className =
            "grid grid-cols-12 items-center py-7 px-3 sm:px-5 border-b";

        row.dataset.id = item.id;

        const price = Number(item.price) || 0;
        const quantity = Math.max(1, Number(item.quantity) || 1);
        const total = price * quantity;

        row.innerHTML = `
            <!-- Checkbox -->
            <div class="col-span-1 flex justify-center">
                <input type="checkbox"
                    class="productCheck w-5 h-5 accent-[#ee4d2d]"
                    data-id="${item.id}">
            </div>

            <!-- Product Details -->
            <div class="col-span-5 flex items-center gap-3 min-w-0">

                <img src="${item.image || ''}"
                    onerror="this.src='https://placehold.co/100x100?text=Product'"
                    class="w-14 h-16 sm:w-20 sm:h-20 object-contain">

                <div class="text-xs sm:text-sm min-w-0">
                    <p class="text-gray-800 break-words">
                        ${item.name || "Product"}
                    </p>

                    <div class="flex flex-wrap gap-1 mt-2">
                        <span class="bg-green-600 text-white text-[10px] px-1">
                            Free Shipping
                        </span>
                        <span class="bg-yellow-400 text-red-600 text-[10px] px-1">
                            Special Offer
                        </span>
                    </div>
                </div>
            </div>

            <!-- Unit Price -->
            <div class="col-span-2 text-center text-sm">
                ฿${price}
            </div>

            <!-- Quantity -->
            <div class="col-span-2 flex justify-center">
                <div class="flex border text-sm">

                    <button onclick="changeQuantity('${item.id}', -1)"
                        class="px-2 sm:px-3 py-1 hover:bg-gray-100">
                        −
                    </button>

                    <span class="px-3 sm:px-4 py-1 border-x">
                        ${quantity}
                    </span>

                    <button onclick="changeQuantity('${item.id}', 1)"
                        class="px-2 sm:px-3 py-1 hover:bg-gray-100">
                        +
                    </button>

                </div>
            </div>

            <!-- Total Price -->
            <div class="col-span-1 text-center text-[#ee4d2d] text-sm">
                ฿${total.toLocaleString()}
            </div>

            <!-- Actions -->
            <div class="col-span-1 text-center text-xs sm:text-sm">
                <button onclick="deleteProduct('${item.id}')"
                    class="hover:text-[#ee4d2d]">
                    Delete
                </button>
            </div>
        `;

        container.appendChild(row);
    });

    // Update product count
    document.getElementById("productCount").innerText = cart.length;

    updateTotal();
    updateCartCount();
}

// Change quantity
function changeQuantity(id, amount) {
    const cart = getCart();

    const item = cart.find(
        product => String(product.id) === String(id)
    );

    if (!item) return;

    item.quantity = Math.max(1, Number(item.quantity || 1) + amount);

    saveCart(cart);
    renderCart();
}

// Delete one product
function deleteProduct(id) {
    const cart = getCart();

    const updatedCart = cart.filter(
        item => String(item.id) !== String(id)
    );

    saveCart(updatedCart);
    renderCart();
}

// Select all checkboxes
function updateCheckboxes(checked) {
    document.querySelectorAll(".productCheck").forEach(box => {
        box.checked = checked;
    });

    document.getElementById("selectAll").checked = checked;
    document.getElementById("bottomSelectAll").checked = checked;
    document.getElementById("shopCheck").checked = checked;

    updateTotal();
}

// Checkbox events
document.getElementById("selectAll").addEventListener("change", function () {
    updateCheckboxes(this.checked);
});

document.getElementById("bottomSelectAll").addEventListener("change", function () {
    updateCheckboxes(this.checked);
});

document.getElementById("shopCheck").addEventListener("change", function () {
    updateCheckboxes(this.checked);
});

// Calculate selected total
function updateTotal() {
    const cart = getCart();

    const selectedIds = Array.from(
        document.querySelectorAll(".productCheck:checked")
    ).map(box => String(box.dataset.id));

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        if (selectedIds.includes(String(item.id))) {
            total += Number(item.price) * Number(item.quantity);
            count += Number(item.quantity);
        }
    });

    document.getElementById("grandTotal").innerText =
        total.toLocaleString();

    document.getElementById("selectedCount").innerText = count;

    const allChecked = cart.length > 0 &&
        selectedIds.length === cart.length;

    document.getElementById("selectAll").checked = allChecked;
    document.getElementById("bottomSelectAll").checked = allChecked;
    document.getElementById("shopCheck").checked = allChecked;
}

// Individual checkbox event
document.addEventListener("change", function (event) {
    if (event.target.classList.contains("productCheck")) {
        updateTotal();
    }
});

// Delete selected products
function deleteSelectedProducts() {
    const selectedIds = Array.from(
        document.querySelectorAll(".productCheck:checked")
    ).map(box => String(box.dataset.id));

    const updatedCart = getCart().filter(
        item => !selectedIds.includes(String(item.id))
    );

    saveCart(updatedCart);
    renderCart();
}

// Checkout
function checkout() {
    const selected = Array.from(
        document.querySelectorAll(".productCheck:checked")
    );

    if (selected.length === 0) {
        alert("Please select a product first!");
        return;
    }

    const total = Number(
        document.getElementById("grandTotal").innerText.replace(/,/g, "")
    );

    alert("Checkout successful!\nTotal: ฿" + total.toLocaleString());
}

// Update header cart count
function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    // Update whichever header cart count element exists
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.innerText = count;
    }
}

// Initial render
renderCart();

// You May Also Like - Shopee Product UI
function renderCartRecommendations() {

    const container = document.getElementById("productRecommendations");

    if (!container) return;

    const products = JSON.parse(
        localStorage.getItem("searchProducts") || "[]"
    );

    if (!products.length) {
        console.log("No recommendation products found.");
        return;
    }

    container.innerHTML = "";

    products.slice(0, 12).forEach(product => {

        const card = document.createElement("div");

        card.className = `
            bg-white border border-transparent
            hover:border-[#ee4d2d]
            hover:shadow-lg transition duration-200
            group relative cursor-pointer min-w-0
        `;

        card.innerHTML = `
            <!-- Product Image Container -->
            <div class="relative overflow-hidden">

                <img src="${product.image || ''}"
                     alt="${product.name || ''}"
                     class="w-full aspect-square object-cover
                            transition-transform duration-300
                            group-hover:scale-105">

                <!-- Promotion Banner -->
                <img src="./assets/products/promo-banner.png"
                     alt="Promotion"
                     class="absolute bottom-0 left-0 w-full h-auto
                            object-contain z-10 pointer-events-none">

                <!-- Discount -->
                <span class="absolute top-0 right-0 z-20
                             bg-[#ee4d2d]/80 text-white
                             text-[10px] sm:text-xs px-1.5 sm:px-2 py-1">
                    -99%
                </span>

            </div>

            <!-- Product Details -->
            <div class="p-1.5 sm:p-2 min-w-0">

                <h3 class="text-xs sm:text-sm line-clamp-2 break-words">

                    <span class="border border-[#ee4d2d]
                                 text-white text-[9px] sm:text-xs
                                 bg-[#ee4d2d] px-1 mr-1">
                        Preferred
                    </span>

                    ${product.name || product.title || "Product"}

                </h3>

                <!-- Exclusive Tags -->
                <div class="flex flex-wrap gap-1 sm:gap-2 mt-1 min-w-0">

                    <span class="border border-[#ee4d2d]
                                 text-[#ee4d2d] text-[9px] sm:text-xs
                                 p-1 rounded-sm
                                 w-auto max-w-full sm:w-30 line-clamp-1">
                        New User Exclusive
                    </span>

                    <span class="border border-[#ee4d2d]
                                 text-[#ee4d2d] text-[9px] sm:text-xs
                                 p-1 rounded-sm
                                 w-auto max-w-full sm:w-30 line-clamp-1">
                        VIP Exclusive
                    </span>

                </div>

                <!-- Price and Sold -->
                <div class="flex flex-wrap justify-between items-center gap-1 mt-2 sm:mt-3">

                    <span class="text-[#ee4d2d] text-sm sm:text-base font-medium">
                        ฿${product.price || 0}
                    </span>

                    <span class="text-[10px] sm:text-xs text-gray-500">
                        ${product.sold || 0} sold
                    </span>

                </div>

            </div>
        `;

        // Click product
        card.addEventListener("click", function () {

            localStorage.setItem(
                "selectedProduct",
                JSON.stringify(product)
            );

            window.location.href =
                `product-detail.html?id=${product.id}`;
        });

        container.appendChild(card);
    });
}

renderCartRecommendations();