// Завдання 1

//  getElementById()
const eighthElement = document.getElementById("target-element-8");

// querySelector()
const ninthElement = document.querySelector(".target-element-9");


eighthElement.addEventListener("click", () => {
    eighthElement.classList.toggle("active-first");
});

ninthElement.addEventListener("click", () => {
    ninthElement.classList.toggle("active-second");
});

// Завдання 2

const imageContainer = document.getElementById("image-container");
const btnAdd = document.getElementById("btn-add");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnRemove = document.getElementById("btn-remove");

const IMAGE_SRC = "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Skyline_of_Sumy_%28cropped%29.jpg/1280px-Skyline_of_Sumy_%28cropped%29.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=thumbnail";
const IMAGE_ALT = "Місто Суми";
const DEFAULT_WIDTH = 600;
const STEP = 50;

function getLastImage() {
    const images = imageContainer.querySelectorAll("img");
    return images.length > 0 ? images[images.length - 1] : null;
}

btnAdd.addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = "https://smr.gov.ua/";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const newImg = document.createElement("img");
    newImg.src = IMAGE_SRC;
    newImg.alt = IMAGE_ALT;
    newImg.width = DEFAULT_WIDTH;

    link.appendChild(newImg);
    imageContainer.appendChild(link);
});

btnZoomIn.addEventListener("click", () => {
    const img = getLastImage();
    if (img) {
        img.width = img.width + STEP;
    }
});

btnZoomOut.addEventListener("click", () => {
    const img = getLastImage();
    if (img && img.width > 100) {
        img.width = img.width - STEP;
    }
});

btnRemove.addEventListener("click", () => {
    const links = imageContainer.querySelectorAll("a");
    if (links.length > 0) {
        links[links.length - 1].remove();
    }
});