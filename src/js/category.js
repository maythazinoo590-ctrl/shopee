
// CATEGORY DATA

const categories = [
    {
        name: "Bags",
        image: "./assets/categories/bags.webp",
        category: "bags",
        link: "searchresult.html"
    },
    {

        name: "Men Clothes",
        image: "./assets/categories/men.webp",
        category: "men-clothes",
        link: "searchresult.html"
    },
    {
        name: "Men Shoes",
        image: "./assets/categories/menshoes.webp",
        link: "https://shopee.co.th/Men-Shoes-cat.11044949"
    },
    {
        name: "Health & Wellness",
        image: "./assets/categories/mask.webp",
        link: "https://shopee.co.th/Health-Wellness-cat.11044942"
    },
    {
        name: "Women Clothes",
        image: "./assets/categories/dress.webp",
        category: "women-clothes",
        link: "searchresult.html"
    },
    {
        name: "Beauty & Personal Care",
        image: "./assets/categories/beauty.webp",
        link: "beauty&personal.html"
    },
    {
        name: "Women Shoes",
        image: "./assets/categories/womanshoes.webp",
        //link: "https://shopee.co.th/Women-Shoes-cat.11044948"
    },
    {
        name: "Fashion Accessories",
        image: "./assets/categories/necklace.webp",
        //link: "https://shopee.co.th/Fashion-Accessories-cat.11044954"
    },
    {
        name: "Watches & Glasses",
        image: "./assets/categories/watch.webp",
        //link: "https://shopee.co.th/Watches-Glasses-cat.11044952"
    },
    {
        name: "Home & Living",
        image: "./assets/categories/bed.webp",
        link: "https://shopee.co.th/Home-Living-cat.11044956"
    },
    {
        name: "Electronics Accessories",
        image: "./assets/categories/headphone.webp",
        //link: "https://shopee.co.th/Electronics-Accessories-cat.11044946"
    },
    {
        name: "Mobile & Tablets",
        image: "./assets/categories/phone.webp",
        //link: "https://shopee.co.th/Mobile-Tablets-cat.11044951"
    },
    {
        name: "Home Appliances",
        image: "./assets/categories/tv.webp",
        link: "https://shopee.co.th/Home-Appliances-cat.11044955"
    },
    {
        name: "Computers & Laptops",
        image: "./assets/categories/computer.webp",
        //link: "https://shopee.co.th/Computers-Laptops-cat.11044958"
    },
    {
        name: "Cameras",
        image: "./assets/categories/camera.webp",
        //link: "https://shopee.co.th/Cameras-cat.11044963"
    },
    {
        name: "Food & Beverages",
        image: "./assets/categories/food.webp",
        //link: "https://shopee.co.th/Food-Beverages-cat.11044943"
    },
    {
        name: "Baby & Toys",
        image: "./assets/categories/milk.webp",
        //link: "https://shopee.co.th/Baby-Toys-cat.11044960"
    },
    {
        name: "Sports & Outdoors",
        image: "./assets/categories/bicycle.webp",
        //link: "https://shopee.co.th/Sports-Outdoors-cat.11044962"
    },
    {
        name: "Pets",
        image: "./assets/categories/pet.webp",
        link: "https://shopee.co.th/Pets-cat.11044947"
    },
    {
        name: "Gaming & Accessories",
        image: "./assets/categories/gaming.webp",
        //link: "https://shopee.co.th/Gaming-Accessories-cat.11044961"
    },
    {
        name: "Motors",
        image: "./assets/categories/motors.webp",
        // link: "https://shopee.co.th/Gaming-Accessories-cat.11044961"
    },
    {
        name: "Tickets and Vouchers",
        image: "./assets/categories/Voucher.webp",
        //
    },
    {
        name: "Stationery, Books & Hobbies",
        image: "./assets/categories/Book.webp",
        //
    },
    {
        name: "ShopeePay Near Me",
        image: "./assets/categories/shopeepay.webp",
        // link: "https://shopee.co.th/Gaming-Accessories-cat.11044961"
    }
];

// DISPLAY CATEGORIES

const categorySlider = document.getElementById("categorySlider");

function openCategory(category) {

    if (!category) return;

    window.location.href =
        `searchresult.html?category=${encodeURIComponent(category)}`;
}

function displayCategories() {

    if (!categorySlider) return;

    categorySlider.innerHTML = categories.map(category => {

        return `
            <div
                onclick="${category.category
                ? `openCategory('${category.category}')`
                : category.link
                    ? `window.location.href='${category.link}'`
                    : ''
            }"
                class="flex flex-col items-center text-center
                       min-w-0 group p-2 hover:border
                       hover:border-orange-500 transition
                       border border-gray-100
                       cursor-pointer">

                <img src="${category.image}"
                    alt="${category.name}"
                    class="w-16 h-16 object-contain
                           group-hover:scale-105 transition">

                <p class="text-xs mt-2 line-clamp-2">
                    ${category.name}
                </p>

            </div>
        `;

    }).join("");
}




// CATEGORY SLIDER

let currentCategoryPage = 0;

function scrollCategories(direction) {

    const slider = document.getElementById('categorySlider');
    const viewport = document.getElementById('categoryViewport');

    const categoryWidth = slider.children[0].offsetWidth;


    const scrollAmount = categoryWidth * 2;


    const totalWidth = slider.scrollWidth;


    const maxScroll = totalWidth - viewport.clientWidth;


    currentCategoryPage += direction * scrollAmount;

    currentCategoryPage = Math.max(
        0,
        Math.min(currentCategoryPage, maxScroll)
    );

    slider.style.transform =
        `translateX(-${currentCategoryPage}px)`;
}

// INITIALIZE

displayCategories();

window.addEventListener("resize", () => {
    currentCategoryPage = 0;

    if (categorySlider) {
        categorySlider.style.transform = "translateX(0)";
    }
});
