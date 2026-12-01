
const products = [
    {
        name: "Zenyum Sonic Go 3P Refill Brush Heads Kit (Black/White/Pink)",
        oldPrice: 24.90,
        price: 10.90,
        discount: 56,
        stock: "SELLING FAST",
        image: "./assets/promotion/product1.jpeg"
    },
    {
        name: "Zenyum Sonic Go Essential Travel Electric Toothbrush",
        oldPrice: 59.90,
        price: 30.90,
        discount: 48,
        stock: "SELLING FAST",
        image: "./assets/promotion/product2.jpeg"
    },
    {
        name: "Herbs Of Gold Evening Primrose Oil 1000Mg (100s)",
        oldPrice: 33.90,
        price: 28.70,
        discount: 15,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product3.jpeg"
    },
    {
        name: "Dr Althea Gentle Vitamin C Serum (30ml)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 8 LEFT",
        image: "./assets/promotion/product4.jpeg"
    },
    {
        name: "Kinohimitsu ProWhite, a powdered beauty drink supplement",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 7 LEFT",
        image: "./assets/promotion/product5.webp"
    },
    {
        name: "Karihome Gold Adult Goat Milk Powder (700g)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 9 LEFT",
        image: "./assets/promotion/product6.jpeg"
    },
    {
        name: " Purple and color-coded packs",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product7.jpeg"
    },

    {
        name: " California Creamery Nacho Cheese Sauce",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 8 LEFT",
        image: "./assets/promotion/product8.jpeg"
    },

    {
        name: " Kinohimitsu Royal Black,",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product9.jpeg"
    },
    {
        name: "Pokka Lychee Oolong Tea in a 250ml ",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product10.jpeg"
    },
    {
        name: " Fuze Tea Jasmine Flavoured",
        oldPrice: 31.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product11.jpeg"
    },
    {
        name: "UGREEN HiTune S3",
        oldPrice: 22.00,
        price: 23.40,
        discount: 25,
        stock: "ONLY 6 LEFT",
        image: "./assets/promotion/product12.jpeg"
    },
    {
        name: "Fino Premium Touch Hair Oil Serum (Airy Smooth)",
        oldPrice: 31.00,
        price: 23.40,
        discount: 35,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product13.jpeg"
    },
    {
        name: "Abib Collagen Eye Patch Jericho Rose Jelly,",
        oldPrice: 31.00,
        price: 23.40,
        discount: 20,
        stock: "ONLY 10 LEFT",
        image: "./assets/promotion/product14.jpeg"
    },
    {
        name: "Medicube PDRN Pink Glutathione Capsule Cleansing",
        oldPrice: 31.00,
        price: 23.40,
        discount: 35,
        stock: "ONLY 5 LEFT",
        image: "./assets/promotion/product15.jpeg"
    },
    {
        name: "BZU BZU Silky Soft Kids Shampoo",
        oldPrice: 22.00,
        price: 23.40,
        discount: 35,
        stock: "ONLY 6 LEFT",
        image: "./assets/promotion/product16.jpeg"
    }


];

const productList = document.getElementById("product-list");

function displayProducts() {
    productList.innerHTML = products.map((product, index) => `
        <div class="product-card bg-white p-2 relative">

            <span class="absolute top-2 left-0 bg-red-600
                text-white text-xs px-1 z-10">
                Mall
            </span>
<div class="h-[270px] flex items-center justify-center relative bg-white">

    <img
        src="${product.image}"
        alt="${product.name}"
        class="h-full w-full object-contain"
        loading="lazy"
    >

    <div class="absolute bottom-0 w-full
        bg-gradient-to-r from-red-500 to-blue-600
        text-white text-xs font-bold p-2">

        12.12 | FREE SHIPPING | SHOPEE VOUCHERS

    </div>

</div>

            <div class="p-1">

                <h3 class="text-sm leading-6 h-14 overflow-hidden">
                    ${product.name}
                </h3>

                <div class="mt-2">
                    <del class="text-gray-400 text-xs">
                        $${product.oldPrice.toFixed(2)}
                    </del>

                    <span class="bg-yellow-300 text-red-600 text-xs">
                        -${product.discount}%
                    </span>
                </div>

                <div class="flex justify-between items-center">
                    <span class="text-2xl text-orange-600">
                        $${product.price.toFixed(2)}
                    </span>

                    <button
                        onclick="buyProduct(${index})"
                        class="bg-[#f4432d] text-white px-3 py-2 rounded">
                        Buy Now
                    </button>
                </div>

                <div class="h-4 bg-orange-200 rounded-full mt-1 overflow-hidden">
                    <div class="bg-orange-500 w-3/4 h-full
                        text-white text-center text-[10px]">
                        ${product.stock}
                    </div>
                </div>

            </div>
        </div>
    `).join("");
}

function buyProduct(index) {
    console.log("Selected product:", products[index]);
}

displayProducts();
