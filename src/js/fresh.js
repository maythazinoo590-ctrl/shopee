
// FRESH, CHILLED & FROZEN PRODUCTS

const freshProducts = [
    {
        name: "New Multi Steamed Chicken Breast Fillet.",
        oldPrice: 399,
        price: 249,
        discount: 38,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh1.jpeg"
    },
    {
        name: "RedMan Shredded Mozzarella Cheese",
        oldPrice: 199,
        price: 129,
        discount: 35,
        stock: "ONLY 8 LEFT",
        image: "./assets/fresh/fresh2.jpeg"
    },
    {
        name: "New Multi Fuel Protein Series 100% Pasteurized Egg White",
        oldPrice: 499,
        price: 299,
        discount: 40,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh3.jpeg"
    },
    {
        name: "Premium Double Fry Ngoh Hiang ",
        oldPrice: 259,
        price: 159,
        discount: 39,
        stock: "ONLY 5 LEFT",
        image: "./assets/fresh/fresh4.jpeg"
    },
    {
        name: " RedMan Non-Dairy Whipping Cream",
        oldPrice: 129,
        price: 89,
        discount: 31,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh5.jpeg"
    },
    {
        name: "RedMan Mascarpone Cheese",
        oldPrice: 299,
        price: 199,
        discount: 33,
        stock: "ONLY 6 LEFT",
        image: "./assets/fresh/fresh6.jpeg"
    },
    {
        name: " Paysan Breton Le Beurre Demi-Sel",
        oldPrice: 99,
        price: 59,
        discount: 40,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh7.jpeg"
    },
    {
        name: "Golden Churn Pure Creamery Butter Tin",
        oldPrice: 159,
        price: 109,
        discount: 31,
        stock: "ONLY 9 LEFT",
        image: "./assets/fresh/fresh8.jpeg"
    },
    {
        name: "New Multi Fried Boneless Chicken Thigh",
        oldPrice: 199,
        price: 129,
        discount: 35,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh9.jpeg"
    },
    {
        name: "New Multi Crispy Chicken with Seaweed ",
        oldPrice: 149,
        price: 99,
        discount: 34,
        stock: "ONLY 7 LEFT",
        image: "./assets/fresh/fresh10.jpeg"
    },
    {
        name: " Wooyang (Chef Story) Korean Potato & Mozzarella Corn Dog",
        oldPrice: 129,
        price: 79,
        discount: 39,
        stock: "SELLING FAST",
        image: "./assets/fresh/fresh11.jpeg"
    }

];


// DISPLAY FRESH PRODUCTS

function displayFreshProducts() {

    const productList = document.getElementById("fresh-products");

    if (!productList) {
        console.error("fresh-products container not found!");
        return;
    }

    productList.innerHTML = freshProducts.map((product, index) => `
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
                    bg-gradient-to-r from-green-500 to-blue-600
                    text-white text-[8px] sm:text-[10px] md:text-xs
                    font-bold p-1 sm:p-2 text-center">
                    FRESH & CHILLED | FREE SHIPPING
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
                        onclick="buyFreshProduct(${index})"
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

function buyFreshProduct(index) {
    console.log("Selected Fresh Product:", freshProducts[index]);
}


// LOAD FRESH PRODUCTS

document.addEventListener("DOMContentLoaded", () => {

    displayFreshProducts();

    console.log("Fresh products loaded:", freshProducts.length);

});
