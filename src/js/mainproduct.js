const defaultProduct = {
    id: 0,
    name: "Default Product",
    shop: "Mall",
    price: 159,
    discount: 20,
    sold: 0,
    description: "Product description",
    image: "./assets/main/phone.png",
    images: ["./assets/main/phone.png"]
};

let product = defaultProduct;

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// Get selected product from searchresult.js
try {
    const savedProduct = JSON.parse(
        localStorage.getItem("selectedProduct") || "null"
    );

    if (
        savedProduct &&
        Number(savedProduct.id) === productId
    ) {
        product = {
            ...defaultProduct,
            ...savedProduct,

            images:
                Array.isArray(savedProduct.images) &&
                    savedProduct.images.length > 0
                    ? savedProduct.images
                    : savedProduct.image
                        ? [savedProduct.image]
                        : defaultProduct.images
        };
    }
} catch (error) {
    console.error("Cannot load selected product:", error);
}


function renderProduct() {
    const originalPrice = product.discount
        ? product.price / (1 - product.discount / 100)
        : product.price;

    const gallery = document.getElementById("productGallery");
    const mainImage = document.getElementById("mainImage");
    const images = (
        Array.isArray(product.images) && product.images.length > 0
            ? product.images
            : [product.image]
    ).filter(Boolean);

    document.title = `${product.name} | Shopee`;

    const breadcrumb = document.getElementById("productBreadcrumb");
    const shopBadge = document.getElementById("productShopBadge");
    const productName = document.getElementById("productName");
    const productSold = document.getElementById("productSold");
    const productPrice = document.getElementById("productPrice");
    const originalPriceElement =
        document.getElementById("productOriginalPrice");
    const discountElement = document.getElementById("productDiscount");
    const description = document.getElementById("productDescription");
    const longDescription = document.getElementById("longDescription");

    if (breadcrumb) breadcrumb.textContent = product.name;
    if (shopBadge) shopBadge.textContent = product.shop || "Mall";
    if (productName) productName.textContent = product.name;

    if (productSold) {
        productSold.textContent = product.sold ?? 0;
    }

    if (productPrice) {
        productPrice.textContent = formatPrice(product.price);
    }

    if (originalPriceElement) {
        originalPriceElement.textContent =
            product.discount
                ? formatPrice(Math.round(originalPrice))
                : "";
    }

    if (discountElement) {
        discountElement.textContent =
            product.discount ? `-${product.discount}%` : "";
    }

    if (description) {
        description.textContent = product.description || "";
    }

    if (longDescription) {
        longDescription.textContent = product.description || "";
    }

    if (!mainImage || !gallery) {
        console.error("Product gallery elements not found!");
        return;
    }



    mainImage.src = images[0];
    mainImage.alt = product.name;

    gallery.replaceChildren();

    images.forEach((image, index) => {
        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = `${product.name} thumbnail ${index + 1}`;

        thumbnail.className = `
        w-full
        aspect-square
        object-cover
        cursor-pointer
        border-2
        rounded-sm
        transition
        ${index === 0
                ? "border-[#ee4d2d]"
                : "border-transparent"}
    `;

        thumbnail.addEventListener("click", function () {
            mainImage.src = image;

            gallery.querySelectorAll("img").forEach(img => {
                img.classList.remove("border-[#ee4d2d]");
                img.classList.add("border-transparent");
            });

            thumbnail.classList.remove("border-transparent");
            thumbnail.classList.add("border-[#ee4d2d]");
        });

        gallery.appendChild(thumbnail);

        // Check image loading
        thumbnail.onerror = function () {
            console.error("Thumbnail image not found:", image);
        };
    });


}

document.addEventListener("DOMContentLoaded", renderProduct);


function formatPrice(price) {
    return `฿${Number(price).toLocaleString()}`;
}

