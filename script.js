 // ==============================
// SHIVVERSE MAIN SCRIPT
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🕉 ShivVerse Loaded");

});
// ==============================
// STICKY NAVBAR
// ==============================

const navbar = document.querySelector(".navbar");

if(navbar){

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

});

}
// ==============================
// SCROLL TO TOP
// ==============================

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

if(scrollBtn){

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
// ==============================
// PRELOADER
// ==============================

const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {

    if(preloader){
        preloader.style.display = "none";
    }

});
// ==============================
// SCROLL ANIMATION
// ==============================

const hiddenElements = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hiddenElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});
// ==============================
// MOBILE MENU
// ==============================

const menuToggle = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

    menuToggle.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}
// ==============================
// ACTIVE NAVIGATION
// ==============================

const currentPage = window.location.pathname.split("/").pop();

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.classList.add("active");

    }

});
// ==============================
// READING PROGRESS BAR
// ==============================

const progressBar = document.getElementById("progressBar");

if(progressBar){

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

}