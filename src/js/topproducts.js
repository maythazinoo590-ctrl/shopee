
// TOP PRODUCTS
const topProducts = [
    { name: "Towel", image: "./assets/mallProducts/towel.jpeg", sales: "76k+" },
    { name: "Sweater", image: "./assets/mallProducts/sweater.jpeg", sales: "76k+" },
    { name: "Clothes One set", image: "./assets/mallProducts/kidcloth.jpeg", sales: "76k+" },
    { name: "Pillow", image: "./assets/mallProducts/pillow.jpeg", sales: "76k+" },
    { name: "MaxJ Cat Litter", image: "./assets/mallProducts/maxj.jpeg", sales: "76k+" },
    { name: "Maxmo", image: "./assets/mallProducts/maxmo.jpeg", sales: "76k+" },
    { name: "Concealer", image: "./assets/mallProducts/concealer.jpeg", sales: "76k+" },
    { name: "Dish Wash", image: "./assets/mallProducts/dishwash.jpeg", sales: "76k+" },
    { name: "Hanger", image: "./assets/mallProducts/hanger.jpeg", sales: "76k+" },
    { name: "Clear Nose", image: "./assets/mallProducts/clearnose.jpeg", sales: "76k+" },
    { name: "Maca Seed", image: "./assets/mallProducts/macaseed.jpeg", sales: "76k+" },
    { name: "Cushy", image: "./assets/mallProducts/cushy.jpeg", sales: "76k+" },
    { name: "Shelf", image: "./assets/mallProducts/shelf.jpeg", sales: "76k+" },
    { name: "Kumo Baby Diaper", image: "./assets/mallProducts/Kumo.jpeg", sales: "76k+" },
    { name: "Smart TV", image: "./assets/mallProducts/tv.jpeg", sales: "76k+" },
    { name: "Tempered Glass Screen", image: "./assets/mallProducts/phone.jpeg", sales: "76k+" }
];

// DISPLAY PRODUCTS
const topProductSlider = document.getElementById("topProductSlider");

function displayTopProducts() {
    if (!topProductSlider) return;

    topProductSlider.innerHTML = topProducts.map((product, index) => `
        <div onclick="openTopProduct(${index})"
             class="relative min-w-0 group cursor-pointer hover:shadow-md transition">

            <div class="relative">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.style.opacity='0.3'"
                     class="w-full aspect-square object-contain">

                <span class="absolute top-2 left-0 bg-amber-500
                    text-white text-xs px-1 py-1 text-center">
                    TOP
                </span>
            </div>

            <span class="block bg-gray-300 text-white text-xs px-1 py-1 text-center">
                Monthly Sales ${product.sales}
            </span>

            <span class="block text-black text-xs px-1 py-2 text-center">
                ${product.name}
            </span>
        </div>
    `).join("");
}

// CLICK PRODUCT -> PRODUCT DETAIL
function openTopProduct(index) {
    const selected = topProducts[index];

    if (!selected) return;

    const product = {
        id: 3001 + index,
        name: selected.name,
        shop: "Shopee Mall",
        price: 299, // Demo price - change to your actual price
        discount: 0,
        sold: selected.sales,
        rating: 4.8,
        image: selected.image,
        images: [selected.image],
        description: selected.name + " - Shopee Top Product",
        badges: ["Mall", "Top Product"]
    };

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = `product-detail.html?id=${product.id}`;
}

// SLIDER
let currentTopProductPage = 0;

function scrollTopProducts(direction) {
    const slider = document.getElementById("topProductSlider");
    const viewport = document.getElementById("topProductViewport");

    if (!slider || !viewport) return;

    const viewportWidth = viewport.clientWidth;
    const totalPages = Math.ceil(slider.scrollWidth / viewportWidth);

    currentTopProductPage = Math.max(
        0,
        Math.min(currentTopProductPage + direction, totalPages - 1)
    );

    slider.style.transform =
        `translateX(-${currentTopProductPage * viewportWidth}px)`;
}

// RESET ON RESIZE
window.addEventListener("resize", () => {
    currentTopProductPage = 0;

    if (topProductSlider) {
        topProductSlider.style.transform = "translateX(0px)";
    }
});

// INITIAL DISPLAY
displayTopProducts();
