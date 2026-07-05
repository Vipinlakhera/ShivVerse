 const images = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");

const preview = document.getElementById("lightbox-image");

const closeBtn = document.querySelector(".close-lightbox");

images.forEach(img => {

img.addEventListener("click", () => {

lightbox.style.display = "flex";

preview.src = img.src;

preview.alt = img.alt;

});

});

closeBtn.addEventListener("click", () => {

lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

if(e.target===lightbox){

lightbox.style.display="none";

}

});