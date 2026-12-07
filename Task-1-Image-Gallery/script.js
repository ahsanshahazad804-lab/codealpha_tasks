
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const imageCount = document.getElementById("image-count");

let visibleImages = [];
let currentIndex = 0;

function updateVisibleImages() {
    visibleImages = [...galleryItems].filter(item => {
        return item.style.display !== "none";
    });
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.category;

        galleryItems.forEach(item => {
            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

        updateVisibleImages();
    });
});

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateVisibleImages();

        currentIndex = visibleImages.indexOf(item);

        showImage();
        lightbox.classList.add("show");
    });
});

function showImage() {
    const img = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    imageCount.textContent =
        `${currentIndex + 1} / ${visibleImages.length}`;
}

nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
});

prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
});

closeBtn.addEventListener("click", closeLightbox);

function closeLightbox() {
    lightbox.classList.remove("show");
}

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") {
        nextBtn.click();
    }

    if (e.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (e.key === "Escape") {
        closeLightbox();
    }
});

updateVisibleImages();