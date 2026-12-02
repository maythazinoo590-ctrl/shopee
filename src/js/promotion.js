document.addEventListener("DOMContentLoaded", () => {

    const categories = {
        top: "top-products",
        christmas: "christmas-products",
        huat: "huat-products",
        today: "today-products",
        fresh: "fresh-products",
        supermarket: "supermarket-products"
    };

    const tabs = document.querySelectorAll("#promotionTabs .tab-btn");

    // Initially show Top Picks only
    Object.values(categories).forEach(id => {
        const section = document.getElementById(id);
        if (section) section.style.display = "none";
    });

    document.getElementById("top-products").style.display = "grid";

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            const category = tab.dataset.category;
            const selectedId = categories[category];

            console.log("Selected category:", category);

            // Hide all sections
            Object.values(categories).forEach(id => {
                const section = document.getElementById(id);
                if (section) section.style.display = "none";
            });

            // Show selected section
            const selectedSection = document.getElementById(selectedId);

            if (selectedSection) {
                selectedSection.style.display = "grid";
            } else {
                console.error("Product container not found:", selectedId);
            }

            // Update active tab style
            tabs.forEach(btn => {
                btn.classList.remove(
                    "border-b-4",
                    "border-orange-500",
                    "text-orange-500"
                );
                btn.classList.add("text-gray-600");
            });

            tab.classList.add(
                "border-b-4",
                "border-orange-500",
                "text-orange-500"
            );

            tab.classList.remove("text-gray-600");

        });
    });

});