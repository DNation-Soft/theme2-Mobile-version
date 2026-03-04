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
$('.p-details-slider').slick({
    dots: true,
    centerMode: false,
    focusOnSelect: false,
    arrows: false,
});

const qtyInput = document.querySelector('.quantity-input');
const minusBtn = document.querySelector('.quantity-group button:first-child');
const plusBtn = document.querySelector('.quantity-group button:last-child');

minusBtn.addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
});

plusBtn.addEventListener('click', () => {
    let val = parseInt(qtyInput.value);
    if (val < 50) qtyInput.value = val + 1;
});

$(document).ready(function () {
    $(".floting-btn.back").on("click", function (e) {
        e.preventDefault(); window.history.back();
    });
});


$(document).ready(function () {
    // hide the product title initially 
    $(".see-more").on("click", function (e) {
        e.preventDefault();
        $(".product-desc").toggleClass("d-none");
        // show/hide with animation // optional: change button text 
        if ($(".product-desc").is(":visible")) {
             $(this).text("See Less"); 
            }
        else { $(this).text("See More"); 

        }
    });
});