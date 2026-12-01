
document.addEventListener("DOMContentLoaded", function () {

    const mainImage = document.getElementById("galleryMainImage");
    const thumbnailContainer = document.getElementById("galleryThumbnails");


    const galleryImages = [
        "./assets/main/phone.webp",
        "./assets/main/phone1.webp",
        "./assets/main/phone2.webp",
        "./assets/main/phone3.webp",
        "./assets/main/phone4.jpeg"
    ];

    if (!mainImage || !thumbnailContainer) return;


    mainImage.src = galleryImages[0];


    thumbnailContainer.replaceChildren();

    galleryImages.forEach((imageSrc, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = imageSrc;
        thumbnail.alt = `Product thumbnail ${index + 1}`;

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

            mainImage.src = imageSrc;


            thumbnailContainer.querySelectorAll("img").forEach(img => {
                img.classList.remove("border-[#ee4d2d]");
                img.classList.add("border-transparent");
            });


            thumbnail.classList.remove("border-transparent");
            thumbnail.classList.add("border-[#ee4d2d]");

        });

        thumbnailContainer.appendChild(thumbnail);

    });

});