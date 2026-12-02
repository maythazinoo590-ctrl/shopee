// CHRISTMAS MARKET PRODUCTS

const christmasProducts = [
    {
        name: "Christmas Jolly Hamper",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas1.jpeg"
    },
    {
        name: "McPherson Aimee's Garden Pink Moscato Wine",
        oldPrice: 299,
        price: 159,
        discount: 47,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas2.jpeg"
    },
    {
        name: "Hearty Clam Chowder",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/christmas/christmas3.jpeg"
    },
    {
        name: "Christmas Club Cookie Gift Set",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas4.jpeg"
    },
    {
        name: " Conrad Singapore Marina Bay",
        oldPrice: 129,
        price: 59,
        discount: 54,
        stock: "ONLY 5 LEFT",
        image: "./assets/christmas/christmas5.jpeg"
    },
    {
        name: " Four Seasons Durians",
        oldPrice: 599,
        price: 299,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas6.jpeg"
    },
    { 
        name: "Christmas Twinkle Collection cookie ",
        oldPrice: 159,
        price: 89,
        discount: 44,
        stock: "ONLY 9 LEFT",
        image: "./assets/christmas/christmas7.jpeg"
    },
    {
        name: "Guanaja Chocolate Log Cake: 500g",
        oldPrice: 499,
        price: 249,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas8.jpeg"
    },
    {
        name: "Santa Claus Cake (Original Topping Cream)",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "ONLY 6 LEFT",
        image: "./assets/christmas/christmas9.jpeg"
    },
    {
        name: "Ramón Peña (Silver Line) Stuffed Squid in Ink Sauce",
        oldPrice: 299,
        price: 149,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas10.jpeg"
    },
    {
        name: " Mdm Ling Bakery Molten Chocolate Cookies ",
        oldPrice: 259,
        price: 129,
        discount: 50,
        stock: "ONLY 7 LEFT",
        image: "./assets/christmas/christmas11.jpeg"
    },
    {
        name: "Mdm Ling Bakery Almond Cookies ",
        oldPrice: 159,
        price: 79,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas12.jpeg"
    },
    {
        name: "Slow-Cooked Short Rib with Ras El Hanout,",
        oldPrice: 399,
        price: 199,
        discount: 50,
        stock: "ONLY 5 LEFT",
        image: "./assets/christmas/christmas13.jpeg"
    },
    {
        name: "French trompe-l'œil (fruit illusion) pastries",
        oldPrice: 199,
        price: 99,
        discount: 50,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas14.jpeg"
    },
    {
        name: " Mdm Ling Bakery Purple Sweet Potato Cookies ",
        oldPrice: 499,
        price: 249,
        discount: 50,
        stock: "ONLY 8 LEFT",
        image: "./assets/christmas/christmas15.jpeg"
    },
    {
        name: " Quan Shui Wet Market Fresh Pork Balls",
        oldPrice: 129,
        price: 69,
        discount: 46,
        stock: "SELLING FAST",
        image: "./assets/christmas/christmas16.jpeg"
    }
];



// DISPLAY CHRISTMAS PRODUCTS


function displayChristmasProducts() {

    const productList = document.getElementById("christmas-products");

    if (!productList) return;

    productList.innerHTML = christmasProducts.map((product, index) => `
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
                        onclick="buyChristmasProduct(${index})"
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

function buyChristmasProduct(index) {
    console.log("Selected Christmas Product:", christmasProducts[index]);
}

// DISPLAY CHRISTMAS WHEN CLICKED
document.addEventListener("DOMContentLoaded", () => {

    const productList = document.getElementById("christmas-products");

    if (!productList) {
        console.error("christmas-products container not found!");
        return;
    }

    displayChristmasProducts();

    console.log("Christmas products loaded:", christmasProducts.length);

});
