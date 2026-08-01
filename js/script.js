const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-content img");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxCounter = document.querySelector(".lightbox-counter");

const closeButton = document.querySelector(".lightbox-close");
const previousButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");


const images = Array.from(galleryItems).map((item) => {

    const image = item.querySelector("img");
    const title = item.querySelector("h3");
    const category = item.dataset.category;

    return {
        element: item,
        src: image.src,
        alt: image.alt,
        title: title.textContent,
        category: category
    };

});


let visibleImages = [...images];
let currentIndex = 0;


/* FILTER GALLERY */

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;


        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        visibleImages = [];

        galleryItems.forEach((item) => {

            const category = item.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                item.classList.remove("hidden");

                const imageData = images.find(
                    (image) => image.element === item
                );

                visibleImages.push(imageData);

            } else {

                item.classList.add("hidden");

            }

        });

    });

});


/*     OPEN LIGHTBOX    */

galleryItems.forEach((item) => {

    item.addEventListener("click", () => {

        const imageData = images.find(
            (image) => image.element === item
        );

        const index = visibleImages.findIndex(
            (image) => image.element === item
        );

        if (index !== -1) {
            currentIndex = index;
            openLightbox(imageData);
        }

    });

});


function openLightbox(imageData) {

    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.alt;

    lightboxTitle.textContent = imageData.title;

    updateCounter();

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


/*     CLOSE LIGHTBOX      */

function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


closeButton.addEventListener("click", closeLightbox);


/*  PREVIOUS IMAGE   */

previousButton.addEventListener("click", showPrevious);


function showPrevious() {

    if (visibleImages.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    updateLightbox();

}



nextButton.addEventListener("click", showNext);


function showNext() {

    if (visibleImages.length === 0) return;

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    updateLightbox();

}


/*  UPDATE LIGHTBOX   */

function updateLightbox() {

    const imageData = visibleImages[currentIndex];

    lightboxImage.src = imageData.src;
    lightboxImage.alt = imageData.alt;

    lightboxTitle.textContent = imageData.title;

    updateCounter();

}


function updateCounter() {

    lightboxCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(
            visibleImages.length
        ).padStart(2, "0")}`;

}


/* KEYBOARD CONTROLS */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    switch (event.key) {

        case "Escape":
            closeLightbox();
            break;

        case "ArrowLeft":
            showPrevious();
            break;

        case "ArrowRight":
            showNext();
            break;

    }

});


/* CLOSE WHEN CLICKING BACKDROP */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


/*    MOBILE MENU    */
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".nav");

if (menuButton) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("mobile-open");

        const isOpen =
            navigation.classList.contains("mobile-open");

        menuButton.textContent =
            isOpen ? "×" : "☰";

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

}


/* Close mobile menu after navigation */

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("mobile-open");

        menuButton.textContent = "☰";

        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

    });

});


/*  IMAGE LOAD ERROR HANDLING */

document.querySelectorAll(".gallery-item img").forEach((image) => {

    image.addEventListener("error", () => {

        image.alt = "Image unavailable";

        image.style.opacity = "0.3";

    });

});


/* IMAGE LOADING  */

const galleryImages =
    document.querySelectorAll(".gallery-item img");

galleryImages.forEach((image) => {

    if (image.complete) {

        image.classList.add("loaded");

    } else {

        image.addEventListener("load", () => {

            image.classList.add("loaded");

        });

    }

});