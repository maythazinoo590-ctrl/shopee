
// SHOPEE SUPERMARKET PRODUCTS

const supermarketProducts = [
    {
        name: "Sakura Japonica Short Grain Rice",
        oldPrice: 299,
        price: 199,
        discount: 33,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket1.jpeg"
    },
    {
        name: " POKKA Ice Peach Tea  ",
        oldPrice: 99,
        price: 69,
        discount: 30,
        stock: "ONLY 8 LEFT",
        image: "./assets/supermarket/supermarket2.jpeg"
    },
    {
        name: " OKI Premium Canola Oil",
        oldPrice: 129,
        price: 79,
        discount: 39,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket3.jpeg"
    },
    {
        name: " Vicks BabyBalsam Moisturising & Soothing Baby Care",
        oldPrice: 119,
        price: 79,
        discount: 34,
        stock: "ONLY 5 LEFT",
        image: "./assets/supermarket/supermarket4.jpeg"
    },
    {
        name: " Hershey's Kitchens Semi-Sweet Chocolate Chips ",
        oldPrice: 159,
        price: 99,
        discount: 38,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket5.jpeg"
    },
    {
        name: "Monde Pola Snack Original",
        oldPrice: 199,
        price: 129,
        discount: 35,
        stock: "ONLY 6 LEFT",
        image: "./assets/supermarket/supermarket6.jpeg"
    },
    {
        name: "Downy Sunrise Fresh Concentrate Fabric Conditioner",
        oldPrice: 149,
        price: 99,
        discount: 34,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket7.jpeg"
    },
    {
        name: "Kinohimitsu JellyBoost Lutein",
        oldPrice: 89,
        price: 59,
        discount: 34,
        stock: "ONLY 9 LEFT",
        image: "./assets/supermarket/supermarket8.jpeg"
    },
    {
        name: "Kleenex On The Go Hanky Pack (3-Ply)",
        oldPrice: 259,
        price: 169,
        discount: 35,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket9.jpeg"
    },
    {
        name: "Dasani Natural Mineral Water",
        oldPrice: 129,
        price: 79,
        discount: 39,
        stock: "ONLY 7 LEFT",
        image: "./assets/supermarket/supermarket10.jpeg"
    },
    {
        name: "Bioré Skincare Facial Wash Moisture",
        oldPrice: 99,
        price: 59,
        discount: 40,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket11.jpeg"
    },
    {
        name: "Oldam Baby Wet Wipes (Cap Cover)",
        oldPrice: 199,
        price: 129,
        discount: 35,
        stock: "ONLY 5 LEFT",
        image: "./assets/supermarket/supermarket12.jpeg"
    },
    {
        name: "Shan Fried Fish Masala",
        oldPrice: 89,
        price: 49,
        discount: 45,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket13.jpeg"
    },
    {
        name: "Zess Super Ring Cheese Crackers ",
        oldPrice: 149,
        price: 99,
        discount: 34,
        stock: "ONLY 8 LEFT",
        image: "./assets/supermarket/supermarket14.jpeg"
    },
    {
        name: " Vaseline Intensive Care Cocoa Radiant Body Lotion",
        oldPrice: 199,
        price: 129,
        discount: 35,
        stock: "SELLING FAST",
        image: "./assets/supermarket/supermarket15.jpeg"
    },
    {
        name: " Vaseline Intensive Care Cocoa Radiant Body Lotion",
        oldPrice: 79,
        price: 49,
        discount: 38,
        stock: "ONLY 4 LEFT",
        image: "./assets/supermarket/supermarket16.jpeg"
    }
];


// DISPLAY SUPERMARKET PRODUCTS

function displaySupermarketProducts() {

    const productList = document.getElementById("supermarket-products");

    if (!productList) {
        console.error("supermarket-products container not found!");
        return;
    }

    productList.innerHTML = supermarketProducts.map((product, index) => `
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
                    bg-gradient-to-r from-orange-500 to-red-600
                    text-white text-[8px] sm:text-[10px] md:text-xs
                    font-bold p-1 sm:p-2 text-center">
                    SHOPEE SUPERMARKET | FREE SHIPPING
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
                        onclick="buySupermarketProduct(${index})"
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

function buySupermarketProduct(index) {
    console.log("Selected Supermarket Product:", supermarketProducts[index]);
}


// LOAD SUPERMARKET PRODUCTS

document.addEventListener("DOMContentLoaded", () => {

    displaySupermarketProducts();

    console.log("Supermarket products loaded:", supermarketProducts.length);

});
