// ---------------------------------------
// SEARCH KEYWORDS + LIVE SUGGESTIONS
// ---------------------------------------
let searchKeywords = [
    "clothing", "traditional", "baby", "toys", "electronics", "home decor",
    "top picks", "recommended", "trending", "books", "best seller",
    "more products", "gifts", "popular gifts"
];

// SHOW SUGGESTIONS UNDER SEARCH BAR
function showSuggestions(text) {
    let box = document.getElementById("suggestions");
    let query = text.toLowerCase().trim();

    if (!box) return; // safety

    if (query.length === 0) {
        box.style.display = "none";
        return;
    }

    let matches = searchKeywords.filter(word => word.includes(query));

    box.innerHTML = "";

    if (matches.length === 0) {
        box.innerHTML = `<div class="no-result">No results found</div>`;
        box.style.display = "block";
        return;
    }

    matches.forEach(match => {
        let item = document.createElement("div");
        item.classList.add("suggestion-item");
        item.textContent = match;

        item.onclick = () => {
            document.querySelector(".search-box").value = match;
            box.style.display = "none";
            searchWebsite(); // scroll to section
        };

        box.appendChild(item);
    });

    box.style.display = "block";
}

// HIDE SUGGESTIONS WHEN CLICKING OUTSIDE
document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-wrapper")) {
        let box = document.getElementById("suggestions");
        if (box) box.style.display = "none";
    }
});


// ---------------------------------------
// SEARCH SYSTEM (SCROLL TO SECTIONS)
// ---------------------------------------
function searchWebsite() {
    let input = document.querySelector(".search-box");
    if (!input) return;

    let query = input.value.toLowerCase().trim();

    let sections = {
        "category": "categories",
        "categories": "categories",
        "clothing": "categories",
        "traditional": "categories",
        "baby": "categories",
        "toys": "categories",
        "electronics": "categories",
        "home decor": "categories",
        "decor": "categories",

        "top picks": "top-picks",
        "recommended": "top-picks",

        "trending": "trending",
        "trend": "trending",

        "books": "books",
        "best seller": "books",

        "more": "more-products",
        "products": "more-products",

        "gifts": "gifts",
        "popular gifts": "gifts"
    };

    if (sections[query]) {
        let target = document.getElementById(sections[query]);
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    } else {
        alert("No results found for: " + query);
    }
}


// ---------------------------------------
// SIDEBAR
// ---------------------------------------
function openSidebar() {
    document.getElementById("sidebar").style.left = "0";
    document.getElementById("main").style.marginLeft = "260px";
    document.getElementById("overlay").style.display = "block";
}

function closeSidebar() {
    document.getElementById("sidebar").style.left = "-260px";
    document.getElementById("main").style.marginLeft = "0";
    document.getElementById("overlay").style.display = "none";
}


// ---------------------------------------
// CAROUSEL (SMOOTH SLIDER)
// ---------------------------------------
let slideIndex = 0;

function updateCarousel() {
    const carousel = document.querySelector(".carousel");
    const slides = document.querySelectorAll(".slide");

    if (!carousel || slides.length === 0) return;

    carousel.style.transform = `translateX(-${slideIndex * 100}%)`;
}

function nextSlide() {
    const slides = document.querySelectorAll(".slide");
    if (slides.length === 0) return;

    slideIndex = (slideIndex + 1) % slides.length;
    updateCarousel();
}

function prevSlide() {
    const slides = document.querySelectorAll(".slide");
    if (slides.length === 0) return;

    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    updateCarousel();
}

document.addEventListener("DOMContentLoaded", () => {
    updateCarousel();
    setInterval(nextSlide, 4000); // auto slide every 4 seconds
});
