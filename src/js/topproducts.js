
// TOP PRODUCTS

const topProducts = [
    {
        name: "Towel",
        image: "./assets/mallProducts/towel.jpeg",
        sales: "76k+"
    },
    {
        name: "Sweater",
        image: "./assets/mallProducts/sweater.jpeg",
        sales: "76k+"
    },
    {
        name: "Clothes One set",
        image: "./assets/mallProducts/kidcloth.jpeg",
        sales: "76k+"
    },
    {
        name: "Pillow",
        image: "./assets/mallProducts/pillow.jpeg",
        sales: "76k+"
    },
    {
        name: "MaxJ Cat Litter",
        image: "./assets/mallProducts/maxj.jpeg",
        sales: "76k+"
    },
    {
        name: "Maxmo",
        image: "./assets/mallProducts/maxmo.jpeg",
        sales: "76k+"
    },
    {
        name: "Concealer",
        image: "./assets/mallProducts/concealer.jpeg",
        sales: "76k+"
    },
    {
        name: "Dish Wash",
        image: "./assets/mallProducts/dishwash.jpeg",
        sales: "76k+"
    },
    {
        name: "Hanger",
        image: "./assets/mallProducts/hanger.jpeg",
        sales: "76k+"
    },
    {
        name: "Clear Nose",
        image: "./assets/mallProducts/clearnose.jpeg",
        sales: "76k+"
    },
    {
        name: "Maca Seed",
        image: "./assets/mallProducts/macaseed.jpeg",
        sales: "76k+"
    },
    {
        name: "Cushy",
        image: "./assets/mallProducts/cushy.jpeg",
        sales: "76k+"
    },
    {
        name: "Shelf",
        image: "./assets/mallProducts/shelf.jpeg",
        sales: "76k+"
    },
    {
        name: "Kumo Baby Diaper",
        image: "./assets/mallProducts/Kumo.jpeg",
        sales: "76k+"
    },
    {
        name: "Smart TV",
        image: "./assets/mallProducts/tv.jpeg",
        sales: "76k+"
    },
    {
        name: "Tempered Glass Screen",
        image: "./assets/mallProducts/phone.jpeg",
        sales: "76k+"
    }
];

// DISPLAY PRODUCTS

const topProductSlider = document.getElementById("topProductSlider");

function displayTopProducts() {

    if (!topProductSlider) return;

    topProductSlider.innerHTML = topProducts.map(product => `
        <div class="relative min-w-0 group cursor-pointer">

            <div class="relative">

                <img src="${product.image}"
                    alt="${product.name}"
                    class="w-full aspect-square object-contain">

                <span class="absolute top-2 left-0 bg-amber-500
                    text-white text-xs px-1 py-1 text-center">
                    TOP
                </span>

            </div>

            <span class="block bg-gray-300 text-white text-xs px-1 py-1 text-center">
                Monthly Sales ${product.sales}
            </span>

            <span class="block text-black text-xs px-1 py-1 text-center">
                ${product.name}
            </span>

        </div>
    `).join("");
}

displayTopProducts();
