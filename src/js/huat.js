
// HUAT MARKET PRODUCTS

const huatProducts = [
    {
        name: "Coca-Cola Light (24 x 320ml)",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat1.jpeg"
    },
    {
        name: "Coca-Cola Original Taste - Less Sugar ",
        oldPrice: 299,
        price: 159,
        discount: 47,
        stock: "SELLING FAST",
        image: "./assets/huat/huat2.jpeg"
    },
    {
        name: "Schweppes Tonic Water",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/huat/huat3.jpeg"
    },
    {
        name: "Christmas Club Cookie Gift Set",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat4.jpeg"
    },
    {
        name: "Conrad Singapore Marina Bay",
        oldPrice: 129,
        price: 59,
        discount: 54,
        stock: "ONLY 5 LEFT",
        image: "./assets/huat/huat5.jpeg"
    },
    {
        name: "Four Seasons Durians",
        oldPrice: 599,
        price: 299,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat6.jpeg"
    },
    {
        name: "Christmas Twinkle Collection Cookie",
        oldPrice: 159,
        price: 89,
        discount: 44,
        stock: "ONLY 9 LEFT",
        image: "./assets/huat/huat7.jpeg"
    },
    {
        name: "Guanaja Chocolate Log Cake: 500g",
        oldPrice: 499,
        price: 249,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat8.jpeg"
    },
    {
        name: "Santa Claus Cake (Original Topping Cream)",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "ONLY 6 LEFT",
        image: "./assets/huat/huat9.jpeg"
    },
    {
        name: "Ramón Peña (Silver Line) Stuffed Squid in Ink Sauce",
        oldPrice: 299,
        price: 149,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat10.jpeg"
    },
    {
        name: "Mdm Ling Bakery Molten Chocolate Cookies",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 7 LEFT",
        image: "./assets/huat/huat11.jpeg"
    },
    {
        name: "Mdm Ling Bakery Almond Cookies",
        oldPrice: 159,
        price: 79,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat12.jpeg"
    },
    {
        name: "Slow-Cooked Short Rib with Ras El Hanout",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "ONLY 5 LEFT",
        image: "./assets/huat/huat13.jpeg"
    },
    {
        name: "French trompe-l'œil (fruit illusion) pastries",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/huat/huat14.jpeg"
    },
    {
        name: "Mdm Ling Bakery Purple Sweet Potato Cookies",
        oldPrice: 499,
        price: 249,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/huat/huat15.jpeg"
    },
    {
        name: "Quan Shui Wet Market Fresh Pork Balls",
        oldPrice: 129,
        price: 69,
        discount: 46,
        stock: "SELLING FAST",
        image: "./assets/huat/huat16.jpeg"
    }
];


// DISPLAY HUAT PRODUCTS

function displayHuatProducts() {

    const productList = document.getElementById("huat-products");

    if (!productList) {
        console.error("huat-products container not found!");
        return;
    }

    productList.innerHTML = huatProducts.map((product, index) => `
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
                    CHRISTMAS SALE | FREE SHIPPING | SHOPEE VOUCHERS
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
                        onclick="buyHuatProduct(${index})"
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

function buyHuatProduct(index) {
    console.log("Selected Huat Product:", huatProducts[index]);
}


// LOAD HUAT PRODUCTS

document.addEventListener("DOMContentLoaded", () => {

    displayHuatProducts();

    console.log("Huat products loaded:", huatProducts.length);

});
