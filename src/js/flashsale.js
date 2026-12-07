
// FLASH SALE PRODUCTS

const flashProducts = [
    {
        name: "Mistine Product",
        image: "./assets/flashproducts/mistine.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Vaseline Product",
        image: "./assets/flashproducts/vaseline1.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Shampoo",
        image: "./assets/flashproducts/shampoo.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Lux Product",
        image: "./assets/flashproducts/lux.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Nivea Product",
        image: "./assets/flashproducts/nivea.jpg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Hand Cream",
        image: "./assets/flashproducts/handcream.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Bubble Product",
        image: "./assets/flashproducts/bubble.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Bubble Shower",
        image: "./assets/flashproducts/bubbleshower.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Pantene Product",
        image: "./assets/flashproducts/pantene.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Essence Product",
        image: "./assets/flashproducts/essence.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Shower Product",
        image: "./assets/flashproducts/shower.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    },
    {
        name: "Serum Product",
        image: "./assets/flashproducts/serum.jpeg",
        price: 429,
        discount: 39,
        stock: "SELLING FAST",
        stockPercent: 80
    }
];


// DISPLAY FLASH SALE PRODUCTS

const flashSlider = document.getElementById("flashSlider");

function displayFlashProducts() {

    const slider = document.getElementById("flashSlider");

    if (!slider) {
        console.log("Flash slider not found!");
        return;
    }

    slider.innerHTML = flashProducts.map((product, index) => `
        <div class="flash-product flex-none
            basis-[calc((100%-8px)/2)]
            sm:basis-[calc((100%-16px)/3)]
            md:basis-[calc((100%-24px)/4)]
            lg:basis-[calc((100%-50px)/6)]
            relative group cursor-pointer min-w-0"
            onclick="openFlashProduct(${index})">

            <div class="relative overflow-hidden">

                <img src="${product.image}"
                    alt="${product.name}"
                    class="w-full aspect-square object-contain">

                <span class="absolute top-0 right-0 bg-yellow-400 text-white
                    text-[10px] sm:text-xs px-1 py-1 text-center">
                    ${product.discount}%<br>OFF
                </span>

                <span class="absolute top-1 left-0 bg-red-600 text-white
                    text-[9px] sm:text-[10px] px-1">
                    Mall
                </span>

                <span class="absolute bottom-0 left-0 bg-red-600 text-white
                    text-[8px] sm:text-[9px] px-1 sm:px-2">
                    Super Brand Day
                </span>

            </div>

            <div class="text-center mt-2 sm:mt-3">

                <p class="text-[#ee4d2d] text-xs sm:text-sm font-medium">
                    ฿${product.price}
                </p>

                <div class="bg-[#ffb9a5] rounded-full h-3 mt-2 relative overflow-hidden">

                    <div class="bg-[#ee4d2d] h-full"
                        style="width: ${product.stockPercent}%">
                    </div>

                    <span class="absolute inset-0 text-white text-[8px] sm:text-[9px] font-bold flex items-center justify-center">
                        ${product.stock}
                    </span>

                </div>

            </div>

        </div>
    `).join("");
}

// Click Flash Sale Product
flashSlider.querySelectorAll(".flash-product").forEach(card => {

    card.addEventListener("click", function () {

        const index = Number(this.dataset.productIndex);
        const selected = flashProducts[index];

        const product = {
            id: 101 + index,
            name: selected.name,
            shop: "Mall",
            price: selected.price,
            discount: selected.discount,
            sold: "10k",
            rating: 4.8,
            image: selected.image,
            images: [selected.image],
            description: selected.name,
            badges: ["Mall", "Super Brand Day"]
        };

        localStorage.setItem(
            "selectedProduct",
            JSON.stringify(product)
        );

        window.location.href =
            `product-detail.html?id=${product.id}`;
    });

});

// FLASH SALE SLIDER

let currentFlashPosition = 0;

function scrollFlashProducts(direction) {

    const viewport = document.getElementById("flashViewport");

    if (!flashSlider || !viewport) return;

    const maxPosition = Math.max(
        0,
        flashSlider.scrollWidth - viewport.clientWidth
    );

    // Move by one viewport width
    currentFlashPosition += direction * viewport.clientWidth;

    // Keep slider inside its limits
    currentFlashPosition = Math.max(
        0,
        Math.min(currentFlashPosition, maxPosition)
    );

    flashSlider.style.transform =
        `translateX(-${currentFlashPosition}px)`;
}


// INITIALIZE

displayFlashProducts();


// RESET SLIDER WHEN WINDOW RESIZES

window.addEventListener("resize", () => {

    currentFlashPosition = 0;

    if (flashSlider) {
        flashSlider.style.transform = "translateX(0)";
    }

});
function openFlashProduct(index) {

    const selected = flashProducts[index];

    if (!selected) return;

    const product = {
        id: 9001 + index,
        name: selected.name,
        shop: "Mall",
        price: selected.price,
        discount: selected.discount,
        sold: "10k",
        rating: 4.8,
        image: selected.image,
        images: [selected.image],
        description: selected.name,
        badges: ["Mall", "Super Brand Day"]
    };

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(product)
    );

    window.location.href =
        `product-detail.html?id=${product.id}`;
}
