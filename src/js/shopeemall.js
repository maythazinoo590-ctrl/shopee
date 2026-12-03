// SHOPEE MALL PRODUCTS

const mallProducts = [
    {
        name: "Dr.Pong",
        image: "./assets/mallProducts/Dr.Pong.webp"
    },
    {
        name: "Baby Product",
        image: "./assets/mallProducts/soft.jpeg"
    },
    {
        name: "Detergent",
        image: "./assets/mallProducts/detergent.webp"
    },
    {
        name: "Toothbrush",
        image: "./assets/mallProducts/toothbrush.webp"
    },
    {
        name: "CeraVe",
        image: "./assets/mallProducts/cera.webp"
    },
    {
        name: "L'Oreal",
        image: "./assets/mallProducts/loreal.webp"
    },
    {
        name: "Skintific",
        image: "./assets/mallProducts/skintific.webp"
    },
    {
        name: "Nivea",
        image: "./assets/mallProducts/nivea1.webp"
    },
    {
        name: "Mizumi",
        image: "./assets/mallProducts/mizumi.webp"
    },
    {
        name: "Vaseline",
        image: "./assets/mallProducts/vaseline.webp"
    },
    {
        name: "Maybelline",
        image: "./assets/mallProducts/maybelline.webp"
    },
    {
        name: "Inovate",
        image: "./assets/mallProducts/inovate.webp"
    },
    {
        name: "Official Product",
        image: "./assets/mallProducts/official.webp"
    },
    {
        name: "Dodo Product",
        image: "./assets/mallProducts/dodo.webp"
    },
    {
        name: "La Roche-Posay",
        image: "./assets/mallProducts/laroche.webp"
    },
    {
        name: "Official Product",
        image: "./assets/mallProducts/official.webp"
    }
];


// DISPLAY SHOPEE MALL PRODUCTS

const productSlider = document.getElementById("productSlider");

function displayMallProducts() {

    if (!productSlider) return;

    productSlider.innerHTML = mallProducts.map(product => `
        <div class="mall-product min-w-0 p-2 sm:p-3 flex items-center justify-center">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                class="w-full h-full object-contain hover:scale-105 transition duration-300"
            >

        </div>
    `).join("");
}


// SHOPEE MALL PRODUCT SLIDER

let currentCategoryPage2 = 0;

        function scrollProducts(direction) {
            const slider = document.getElementById('productSlider');
            const viewport = document.getElementById('productViewport');

            const firstProduct = slider.children[0];

            if (!firstProduct) return;

            // Get actual product column width
            const productWidth = firstProduct.offsetWidth;

            // Get grid gap
            const styles = window.getComputedStyle(slider);
            const gap = parseFloat(styles.columnGap) || 0;

            // Calculate visible columns
            const visibleColumns = Math.floor(
                viewport.clientWidth / (productWidth + gap)
            );

            // Calculate total columns (2 rows)
            const totalColumns = Math.ceil(slider.children.length / 2);

            const totalPages = Math.ceil(
                totalColumns / visibleColumns
            );

            // Update page
            currentCategoryPage2 = Math.max(
                0,
                Math.min(currentCategoryPage2 + direction, totalPages - 1)
            );

            // Move slider
            const translateX = -currentCategoryPage2 *
                visibleColumns * (productWidth + gap);

            slider.style.transform = `translateX(${translateX}px)`;
        }

        window.addEventListener('resize', () => {
            currentCategoryPage2 = 0;

            document.getElementById('productSlider')
                .style.transform = 'translateX(0px)';
        });

// INITIALIZE

displayMallProducts();


// RESET WHEN SCREEN SIZE CHANGES

window.addEventListener("resize", () => {

    currentMallPosition = 0;

    if (productSlider) {
        productSlider.style.transform = "translateX(0)";
    }

});