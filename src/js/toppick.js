// TOP PICKS PRODUCTS

const topPickProducts = [
    {
        name: "Zenyum Sonic Go 3P Refill Brush Heads Kit (Black/White/Pink)",
        oldPrice: 24.90,
        price: 10.90,
        discount: 56,
        stock: "SELLING FAST",
        image: "./assets/topPick/product1.jpeg"
    },
    {
        name: "Zenyum Sonic Go Essential Travel Electric Toothbrush",
        oldPrice: 59.90,
        price: 30.90,
        discount: 48,
        stock: "SELLING FAST",
        image: "./assets/topPick/product2.jpeg"
    },
    {
        name: "Herbs Of Gold Evening Primrose Oil 1000Mg (100s)",
        oldPrice: 33.90,
        price: 35.70,
        discount: 15,
        stock: "SELLING FAST",
        image: "./assets/topPick/product3.jpeg"
    },
    {
        name: "Dr Althea Gentle Vitamin C Serum (30ml)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 8 LEFT",
        image: "./assets/topPick/product4.jpeg"
    },
    {
        name: "Kinohimitsu ProWhite, a powdered beauty drink supplement",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "SELLING FAST",
        image: "./assets/topPick/product5.webp"
    },
    {
        name: "Karihome Gold Adult Goat Milk Powder (700g)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 9 LEFT",
        image: "./assets/topPick/product6.jpeg"
    },
    {
        name: " Purple and color-coded packs",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/topPick/product7.jpeg"
    },

    {
        name: " California Creamery Nacho Cheese Sauce",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "SELLING FAST",
        image: "./assets/topPick/product8.jpeg"
    },

    {
        name: " Kinohimitsu Royal Black,",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/topPick/product9.jpeg"
    },
    {
        name: "Pokka Lychee Oolong Tea in a 250ml ",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/topPick/product10.jpeg"
    },
    {
        name: " Fuze Tea Jasmine Flavoured",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/topPick/product11.jpeg"
    },
    {
        name: "UGREEN HiTune S3",
        oldPrice: 22.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 6 LEFT",
        image: "./assets/topPick/product12.jpeg"
    },
    {
        name: "Fino Premium Touch Hair Oil Serum (Airy Smooth)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 35,
        stock: "ONLY 5 LEFT",
        image: "./assets/topPick/product13.jpeg"
    },
    {
        name: "Abib Collagen Eye Patch Jericho Rose Jelly,",
        oldPrice: 31.00,
        price: 23.40,
        discount: 20,
        stock: "ONLY 10 LEFT",
        image: "./assets/topPick/product14.jpeg"
    },
    {
        name: "Medicube PDRN Pink Glutathione Capsule Cleansing",
        oldPrice: 31.00,
        price: 23.40,
        discount: 35,
        stock: "SELLING FAST",
        image: "./assets/topPick/product15.jpeg"
    },
    {
        name: "BZU BZU Silky Soft Kids Shampoo",
        oldPrice: 22.00,
        price: 23.40,
        discount: 35,
        stock: "ONLY 6 LEFT",
        image: "./assets/topPick/product16.jpeg"
    }


];


// DISPLAY TOP PICKS PRODUCTS

function displayTopPickProducts() {

    const productList = document.getElementById("top-products");

    if (!productList) return;

    productList.innerHTML = topPickProducts.map((product, index) => `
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
                    TOP PICKS | FREE SHIPPING | SHOPEE VOUCHERS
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
                        onclick="buyTopPickProduct(${index})"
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

function buyTopPickProduct(index) {
    console.log("Selected Top Pick Product:", topPickProducts[index]);
}


// INITIAL DISPLAY

document.addEventListener("DOMContentLoaded", () => {

    displayTopPickProducts();

});