
const products = [

    { id: 2, name: "Tote Bag", image: "./assets/searchproducts/b2.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 3, name: "Leather Bag", image: "./assets/searchproducts/b3.jpeg", price: 399, rating: 4.7, sold: "8k" },
    { id: 4, name: "Travel Bag", image: "./assets/searchproducts/b4.jpeg", price: 499, rating: 5.0, sold: "12k" },
    { id: 5, name: "Mini Bag", image: "./assets/searchproducts/b5.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 6, name: "Mini Bag", image: "./assets/searchproducts/b6.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 7, name: "Anello black canvas tote bag", image: "./assets/searchproducts/b7.jpeg", price: 200, rating: 4.8, sold: "10k" },
    { id: 8, name: "Fixie Bicycle Messenger Bag", image: "./assets/searchproducts/b8.jpeg", price: 100, rating: 4.8, sold: "5k" },
    { id: 9, name: "Laptop and travel backpacks", image: "./assets/searchproducts/b9.jpeg", price: 200, rating: 4.8, sold: "5k" },
    { id: 10, name: "Crossbody or shoulder bag", image: "./assets/searchproducts/b10.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 11, name: "Black faux leather crescent hobo", image: "./assets/searchproducts/b11.jpeg", price: 200, rating: 4.8, sold: "11k" },
    { id: 12, name: "Sling shoulder bag", image: "./assets/searchproducts/b12.jpeg", price: 250, rating: 4.8, sold: "5k" },
    { id: 13, name: "Minimalist canvas messenger bag", image: "./assets/searchproducts/b13.jpeg", price: 200, rating: 4.8, sold: "5k" },
    { id: 14, name: "Black canvas tote bag", image: "./assets/searchproducts/b14.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 15, name: "Messenger crossbody bag", image: "./assets/searchproducts/b15.jpeg", price: 200, rating: 4.8, sold: "5k" },
    { id: 16, name: "Green-colored canvas tote", image: "./assets/searchproducts/b16.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 17, name: "Mini Bag", image: "./assets/searchproducts/b17.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 18, name: "Brown corduroy shoulder crossbody", image: "./assets/searchproducts/b18.jpeg", price: 200, rating: 4.8, sold: "10k" },
    { id: 19, name: "Cream crescent-shaped nylon crossbody bag", image: "./assets/searchproducts/b19.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 20, name: "Minimalist black faux-leather crossbody", image: "./assets/searchproducts/b20.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 21, name: "Shoulder Bag", image: "./assets/searchproducts/b21.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 22, name: "Black rectangular travel and laptop backpack", image: "./assets/searchproducts/b22.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 23, name: "Cylindrical duffel and gym bags", image: "./assets/searchproducts/b23.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 24, name: "PU leather shoulder hobo bags", image: "./assets/searchproducts/b24.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 25, name: "Light blue-grey flap backpack", image: "./assets/searchproducts/b25.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 26, name: "Army-green canvas hobo bag", image: "./assets/searchproducts/b26.jpeg", price: 200, rating: 4.8, sold: "5k" },
    { id: 27, name: "Cream tote shoulder bag", image: "./assets/searchproducts/b27.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 28, name: "Black flap-top backpack", image: "./assets/searchproducts/b28.jpeg", price: 200, rating: 4.8, sold: "10.1k" },
    { id: 29, name: "Brown canvas messenger or crossbody", image: "./assets/searchproducts/b29.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 30, name: "Dumpling Crossbody Shoulder Bags", image: "./assets/searchproducts/b30.jpeg", price: 159, rating: 4.8, sold: "5k" },
    { id: 31, name: "Dress", image: "./assets/searchproducts/c1.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 32, name: "Dress", image: "./assets/searchproducts/c2.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 33, name: "Dress", image: "./assets/searchproducts/c3.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 34, name: "Dress", image: "./assets/searchproducts/c4.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 35, name: "Dress", image: "./assets/searchproducts/c5.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 36, name: "Dress", image: "./assets/searchproducts/c6.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 37, name: "Dress", image: "./assets/searchproducts/c7.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 38, name: "Dress", image: "./assets/searchproducts/c8.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 39, name: "Dress", image: "./assets/searchproducts/c9.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 40, name: "Dress", image: "./assets/searchproducts/c10.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 41, name: "Dress", image: "./assets/searchproducts/c11.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 42, name: "Dress", image: "./assets/searchproducts/c12.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 43, name: "Dress", image: "./assets/searchproducts/c13.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 44, name: "Dress", image: "./assets/searchproducts/c14.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 45, name: "Dress", image: "./assets/searchproducts/c15.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 45, name: "Dress", image: "./assets/searchproducts/c16.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 46, name: "Dress", image: "./assets/searchproducts/c17.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 47, name: "Dress", image: "./assets/searchproducts/c18.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 48, name: "Dress", image: "./assets/searchproducts/c19.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 49, name: "Dress", image: "./assets/searchproducts/c20.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 50, name: "Dress", image: "./assets/searchproducts/c21.jpeg", price: 299, rating: 4.8, sold: "10k" },

    { id: 51, name: "Shoe", image: "./assets/searchproducts/s1.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 52, name: "Shoe", image: "./assets/searchproducts/s2.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 53, name: "Shoe", image: "./assets/searchproducts/s3.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 54, name: "Shoe", image: "./assets/searchproducts/s4.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 55, name: "Shoe", image: "./assets/searchproducts/s5.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 56, name: "Shoe", image: "./assets/searchproducts/s6.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 57, name: "Shoe", image: "./assets/searchproducts/s7.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 58, name: "Shoe", image: "./assets/searchproducts/s8.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 59, name: "Shoe", image: "./assets/searchproducts/s9.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 60, name: "Shoe", image: "./assets/searchproducts/s10.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 61, name: "Shoe", image: "./assets/searchproducts/s11.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 62, name: "Shoe", image: "./assets/searchproducts/s12.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 63, name: "Shoe", image: "./assets/searchproducts/s13.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 64, name: "Shoe", image: "./assets/searchproducts/s14.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 65, name: "Shoe", image: "./assets/searchproducts/s15.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 66, name: "Shoe", image: "./assets/searchproducts/s16.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 67, name: "Shoe", image: "./assets/searchproducts/s17.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 68, name: "Shoe", image: "./assets/searchproducts/s18.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 69, name: "Shoe", image: "./assets/searchproducts/s19.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 70, name: "Shoe", image: "./assets/searchproducts/s20.jpeg", price: 299, rating: 4.8, sold: "10k" },
    { id: 71, name: "Shoe", image: "./assets/searchproducts/s21.jpeg", price: 299, rating: 4.8, sold: "10k" },

];

function openProductDetail(productId) {
    const selectedProduct = products.find(
        product => product.id === Number(productId)
    );

    if (!selectedProduct) {
        console.error("Product not found!");
        return;
    }

    localStorage.setItem(
        "selectedProduct",
        JSON.stringify(selectedProduct)
    );

    window.location.href =
        `product-detail.html?id=${selectedProduct.id}`;
}

// Get Product Grid
const productGrid = document.getElementById("productGrid");

// Get Search Keyword from URL
const searchParams = new URLSearchParams(window.location.search);
const searchKeyword = (searchParams.get("search") || "").trim().toLowerCase();

// Filter Products

function getFilteredProducts() {
    if (!searchKeyword) {
        return products;
    }

    const searchWords = {
        cloth: ["cloth", "clothes", "clothing", "shirt", "dress", "fashion"],
        clothes: ["cloth", "clothes", "clothing", "shirt", "dress", "fashion"],
        clothing: ["cloth", "clothes", "clothing", "shirt", "dress", "fashion"],
        dress: ["dress", "cloth", "clothes", "clothing", "fashion"],
        bag: ["bag", "bags", "backpack", "tote", "crossbody", "shoulder"],
        shoe: ["shoe", "shoes", "sneaker", "sneakers", "footwear"],
        shoes: ["shoe", "shoes", "sneaker", "sneakers", "footwear"],
        phone: ["phone", "mobile", "smartphone"],
        beauty: ["beauty", "makeup", "cosmetic", "skincare"]
    };

    const keywords = searchWords[searchKeyword] || [searchKeyword];

    return products.filter(product => {
        const productName = product.name.toLowerCase();

        return keywords.some(keyword =>
            productName.includes(keyword)
        );
    });
}



// Display Products
function displayProducts() {
    if (!productGrid) return;

    const filteredProducts = getFilteredProducts();

    // No Product Found
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="col-span-full bg-white p-10 text-center">
                <i class="fa-solid fa-magnifying-glass text-4xl text-gray-300 mb-4"></i>
                <h2 class="text-lg font-semibold text-gray-700">
                    No products found
                </h2>
                <p class="text-sm text-gray-500 mt-2">
                    No results for "${searchKeyword}"
                </p>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => {
        return `
          <div onclick="openProductDetail(${product.id})"
     class="bg-white border border-transparent
     hover:border-[#ee4d2d]
     hover:shadow-lg transition duration-200
     group relative cursor-pointer min-w-0">

                <!-- Product Image Container -->
                <div class="relative overflow-hidden">

                    <img src="${product.image}"
                         alt="${product.name}"
                         class="w-full aspect-square object-cover
                                transition-transform duration-300
                                group-hover:scale-105">

                    <!-- Promotion Banner Image -->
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

                        ${product.name}

                    </h3>

                    <!-- Exclusive Tags -->
                    <div class="flex flex-wrap gap-1 sm:gap-2 mt-1 min-w-0">

                        <span class="border border-[#ee4d2d]
                                     text-[#ee4d2d] text-[9px] sm:text-xs
                                     p-1 rounded-sm
                                     w-auto max-w-full sm:w-30
                                     line-clamp-1">
                            New User Exclusive
                        </span>

                        <span class="border border-[#ee4d2d]
                                     text-[#ee4d2d] text-[9px] sm:text-xs
                                     p-1 rounded-sm
                                     w-auto max-w-full sm:w-30
                                     line-clamp-1">
                            VIP Exclusive
                        </span>

                    </div>

                    <!-- Price and Sold -->
                    <div class="flex flex-wrap justify-between items-center gap-1 mt-2 sm:mt-3">

                        <span class="text-[#ee4d2d] text-sm sm:text-base font-medium">
                            ฿${product.price}
                        </span>

                        <span class="text-[10px] sm:text-xs text-gray-500">
                            ${product.sold} sold
                        </span>

                    </div>

                </div>

                <!-- Find Similar -->
                <div class="absolute top-full left-0 w-full
                            bg-[#ee4d2d] text-white text-center
                            py-2 text-xs sm:text-sm z-30
                            opacity-0 invisible
                            group-hover:opacity-100
                            group-hover:visible
                            transition-all duration-200">

                    Find Similar

                </div>

            </div>
        `;
    }).join("");
}

// Run
displayProducts();

// SHOP BANNER DATA

const shopBannerData = {

    bag: {
        title: '"BAGS"',
        images: [
            "./assets/searchproducts/pasaya.jpeg",
            "./assets/searchproducts/bag1.jpeg",
            "./assets/searchproducts/bag2.jpeg",
            "./assets/searchproducts/bag3.jpeg"
        ],
        names: [
            "PASAYA",
            "PASAYA Bag",
            "PASAYA Bag",
            "PASAYA Bag"
        ],
        prices: ["", "฿990", "฿1390", "฿999"],
        discount: "฿1.3k"
    },

    cloth: {
        title: '"CLOTHES"',
        images: [
            "./assets/searchproducts/c22.jpeg",
            "./assets/searchproducts/c23.jpeg",
            "./assets/searchproducts/c24.jpeg",
            "./assets/searchproducts/c25.jpeg"
        ],
        names: [
            "Clothes Shop",
            "Women Dress",
            "Fashion Dress",
            "Clothes Set"
        ],
        prices: ["", "฿299", "฿399", "฿499"],
        discount: "฿1.5k"
    },

    shoe: {
        title: '"SHOES"',
        images: [
            "./assets/searchproducts/s22.jpeg",
            "./assets/searchproducts/s23.jpeg",
            "./assets/searchproducts/s24.jpeg",
            "./assets/searchproducts/s25.jpeg"
        ],
        names: [
            "Shoes Shop",
            "Men Shoes",
            "Women Shoes",
            "Shoes Set"
        ],
        prices: ["", "฿990", "฿1390", "฿999"],
        discount: "฿1.3k"
    },

};



function updateShopBanner() {

    const keyword = (new URLSearchParams(window.location.search)
        .get("search") || "").trim().toLowerCase();

    const isShoes = ["shoe", "shoes", "sneaker", "sneakers", "footwear"]
        .some(word => keyword.includes(word));

    const isClothes = ["cloth", "clothes", "clothing", "dress", "shirt", "sweater"]
        .some(word => keyword.includes(word));

    let data;

    if (isShoes) {
        data = shopBannerData.shoe;
    } else if (isClothes) {
        data = shopBannerData.cloth;
    } else {
        data = shopBannerData.bag;
    }

    // Change heading
    document.getElementById("shopCategoryTitle").textContent = data.title;

    // Change 4 images
    for (let i = 1; i <= 4; i++) {
        const image = document.getElementById(`shopImage${i}`);

        if (image) {
            image.src = data.images[i - 1];
        }
    }

    // Change shop names
    for (let i = 1; i <= 4; i++) {
        const name = document.getElementById(`shopName${i}`);

        if (name) {
            name.textContent = data.names[i - 1];
        }
    }

    // Change prices
    document.getElementById("shopPrice2").textContent = data.prices[1];
    document.getElementById("shopPrice3").textContent = data.prices[2];
    document.getElementById("shopPrice4").textContent = data.prices[3];

    // Change discount
    document.getElementById("shopDiscount").textContent = data.discount;
}

// Run
updateShopBanner();

