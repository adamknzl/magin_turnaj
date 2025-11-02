/* MOBILE MENU */
let btnMenu = document.getElementsByClassName("btn-menu")
let mobileMenu = document.querySelector('div.header-menu-mobile')
let body = document.body

for (let i = 0; i < btnMenu.length; i++) { // toggling the class .menu-open on <body> element
    btnMenu[i].addEventListener('click', function() {
        body.classList.toggle('menu-open')
    })
}

for (let i = 0; i < btnMenu.length; i++) { // toggling the class .active on <div.header-menu-mobile>
    btnMenu[i].addEventListener('click', function() {
        mobileMenu.classList.toggle('active')
    })
}

/* TOURNAMENT SUBMENU */
let submenuTrigger = document.getElementById("header-submenu-trigger");
let submenu = document.querySelector('.header-submenu-container');

// Function to open the submenu
function openSubmenu() {
    submenu.classList.add('active');
}

// Function to close the submenu
function closeSubmenu() {
    submenu.classList.remove('active');
}

submenuTrigger.addEventListener('click', function() {
    if (submenu.classList.contains('active')) {
        closeSubmenu();
    } else {
        openSubmenu();
    }
});

submenu.addEventListener('mouseout', function(event) {
    // Check if the mouse has moved out of the submenu
    if (!submenu.contains(event.toElement || event.relatedTarget)) {
        closeSubmenu();
    }
});

/* HERO SLIDER */
$(document).ready(function(){
    $('.hero-main-slider').slick({
        prevArrow: '<button type="button" class="hero-main-slider-prev"><i class="fa-solid fa-chevron-left"></i></button>',
        nextArrow: '<button type="button" class="hero-main-slider-next"><i class="fa-solid fa-chevron-right"></i></button>'
    });
  });