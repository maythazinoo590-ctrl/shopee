
// BUY TODAY, GET TODAY PRODUCTS

const todayProducts = [
    {
        name: "Kimviento 8-Inch 7200mAh USB Rechargeable Oscillating Desk Fan",
        oldPrice: 599,
        price: 399,
        discount: 33,
        stock: "SELLING FAST",
        image: "./assets/today/today1.jpeg"
    },
    {
        name: " UGREEN M751 (SKU 45792)",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/today/today2.jpeg"
    },
    {
        name: "UGREEN Nexode 65W 4-Port GaN Fast Charger (3C1A)",
        oldPrice: 129,
        price: 69,
        discount: 47,
        stock: "SELLING FAST",
        image: "./assets/today/today3.jpeg"
    },
    {
        name: "BioFinest Sleep Gummies",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 5 LEFT",
        image: "./assets/today/today4.jpeg"
    },
    {
        name: "Baseus Bowie WM01",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/today/today5.jpeg"
    },
    {
        name: "MOFT Snap-on Phone Stand & Wallet MOVAS",
        oldPrice: 299,
        price: 149,
        discount: 50,
        stock: "ONLY 6 LEFT",
        image: "./assets/today/today6.jpeg"
    },
    {
        name: "Glad2Glow Brightening Lip Serum",
        oldPrice: 199,
        price: 89,
        discount: 55,
        stock: "SELLING FAST",
        image: "./assets/today/today7.jpeg"
    },
    {
        name: "JisuLife Handheld Fan Life9",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 9 LEFT",
        image: "./assets/today/today8.jpeg"
    },
    {
        name: "Glad2Glow 7% Glycolic Acid 3-",
        oldPrice: 159,
        price: 79,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/today/today9.jpeg"
    },
    {
        name: "Neutrogena Rainbath Shower and Bath Gel",
        oldPrice: 99,
        price: 49,
        discount: 50,
        stock: "ONLY 7 LEFT",
        image: "./assets/today/today10.jpeg"
    },
    {
        name: "MamyPoko Extra Dry Nature Pants ",
        oldPrice: 299,
        price: 149,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/today/today11.jpeg"
    },
    {
        name: " SKINTIFIC Serum Series",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "ONLY 5 LEFT",
        image: "./assets/today/today12.jpeg"
    },
    {
        name: "MyLO OTP (Outdoor Total Protect) ",
        oldPrice: 129,
        price: 59,
        discount: 54,
        stock: "SELLING FAST",
        image: "./assets/today/today13.jpeg"
    },
    {
        name: "Glad2Glow Day & Night Body Serum Set ",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/today/today14.jpeg"
    },
    {
        name: " MOFT Snap Magnetic Case MOVAS™ ",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/today/today15.jpeg"
    },
    {
        name: "Glad2Glow Milk Amino Acids Brightening Gentle Cleanser",
        oldPrice: 499,
        price: 249,
        discount: 50,
        stock: "ONLY 4 LEFT",
        image: "./assets/today/today16.jpeg"
    }
];


// DISPLAY TODAY PRODUCTS

function displayTodayProducts() {

    const productList = document.getElementById("today-products");

    if (!productList) {
        console.error("today-products container not found!");
        return;
    }

    productList.innerHTML = todayProducts.map((product, index) => `
        <div class="product-card bg-white p-2 relative min-w-0">

            <span class="absolute top-2 left-0 bg-red-600
                text-white text-[10px] sm:text-xs px-1 z-10">
                Mall
            </span>

            <div class="h-[150px] sm:h-[200px] md:h-[230px] lg:h-[270px]
                flex items-center justify-center relative bg-white">

                <img src="${product.image}"
                    alt="${product.name}"
                    class="h-full w-full object-contain"
                    loading="lazy">

                <div class="absolute bottom-0 w-full
                    bg-gradient-to-r from-red-500 to-blue-600
                    text-white text-[8px] sm:text-[10px] md:text-xs
                    font-bold p-1 sm:p-2 text-center">
                    BUY TODAY, GET TODAY | FREE SHIPPING
                </div>

            </div>

            <div class="p-1">

                <h3 class="text-xs sm:text-sm leading-4 sm:leading-6
                    h-10 sm:h-14 overflow-hidden line-clamp-3">
                    ${product.name}
                </h3>

                <div class="mt-2 flex flex-wrap items-center gap-1">

                    <del class="text-gray-400 text-[10px] sm:text-xs">
                        ฿${product.oldPrice.toFixed(2)}
                    </del>

                    <span class="bg-yellow-300 text-red-600
                        text-[10px] sm:text-xs px-1">
                        -${product.discount}%
                    </span>

                </div>

                <div class="flex flex-wrap justify-between items-center gap-1 mt-1">

                    <span class="text-base sm:text-xl md:text-2xl
                        text-orange-600 font-medium">
                        ฿${product.price.toFixed(2)}
                    </span>

                    <button
                        onclick="buyTodayProduct(${index})"
                        class="bg-[#f4432d] text-white
                        text-[10px] sm:text-xs md:text-sm
                        px-2 sm:px-3 py-1 sm:py-2 rounded whitespace-nowrap">
                        Buy Now
                    </button>

                </div>

                <div class="h-3 sm:h-4 bg-orange-200 rounded-full
                    mt-2 overflow-hidden">

                    <div class="bg-orange-500 w-3/4 h-full
                        text-white text-center text-[8px] sm:text-[10px]
                        leading-3 sm:leading-4 whitespace-nowrap">
                        ${product.stock}
                    </div>

                </div>

            </div>
        </div>
    `).join("");
}


// BUY BUTTON

function buyTodayProduct(index) {
    console.log("Selected Today Product:", todayProducts[index]);
}


// LOAD TODAY PRODUCTS

document.addEventListener("DOMContentLoaded", () => {

    displayTodayProducts();

    console.log("Today products loaded:", todayProducts.length);

});
