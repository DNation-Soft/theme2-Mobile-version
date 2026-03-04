const menuToggle = document.getElementById('menuToggle');
const closeMenuBtn = document.getElementById('closeMenu');
const sideMenu = document.getElementById('sideMenu');
const overlay = document.getElementById('overlay');

function openMenu() {
    sideMenu.classList.add('show');
    overlay.classList.add('show');
}
function closeMenu() {
    sideMenu.classList.remove('show');
    overlay.classList.remove('show');
}

menuToggle.addEventListener('click', openMenu);
closeMenuBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

$('.nav-slider').slick({
    dots: false,
    centerMode: false,
    focusOnSelect: false,
    variableWidth: true,
    infinite: false,
    arrows: false,
});

$(document).ready(function () {
    // hide the password section initially
    $("#changePass").hide();

    // toggle on checkbox change
    $("#ChangePassword").on("change", function () {
        if ($(this).is(":checked")) {
            $("#changePass").slideDown(); // show with animation
        } else {
            $("#changePass").slideUp();   // hide with animation
        }
    });
});
