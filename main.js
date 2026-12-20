const button = document.getElementById("toggle-dark-mode");

button.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        button.innerHTML = "🌙";
    } else {
        button.innerHTML = "☀️";
    }

});

// BURGER MENU

const burgerButton = document.getElementById("burger-button");
const sideMenu = document.getElementById("side-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("menu-overlay");

// Ouvrir le menu
burgerButton.addEventListener("click", function () {

    sideMenu.classList.add("active");
    burgerButton.classList.add("active");
    overlay.classList.add("active");

});

// Fermer le menu
closeMenu.addEventListener("click", function () {

    sideMenu.classList.remove("active");
    burgerButton.classList.remove("active");
    overlay.classList.remove("active");

});

// Fermer en cliquant à l'extérieur
overlay.addEventListener("click", function () {

    sideMenu.classList.remove("active");
    burgerButton.classList.remove("active");
    overlay.classList.remove("active");

});