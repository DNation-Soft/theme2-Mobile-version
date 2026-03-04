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

const rangeMin = document.getElementById('rangeMin');
const rangeMax = document.getElementById('rangeMax');
const labelMin = document.getElementById('labelMin');
const labelMax = document.getElementById('labelMax');
const rangeFill = document.getElementById('rangeFill');
const GAP = 50;

function updateSlider() {
    let minVal = parseInt(rangeMin.value);
    let maxVal = parseInt(rangeMax.value);

    if (maxVal - minVal < GAP) {
        if (this === rangeMin) {
            rangeMin.value = maxVal - GAP;
            minVal = parseInt(rangeMin.value);
        } else {
            rangeMax.value = minVal + GAP;
            maxVal = parseInt(rangeMax.value);
        }
    }

    const total = rangeMin.max - rangeMin.min;
    const leftPct = ((minVal - rangeMin.min) / total) * 100;
    const rightPct = ((maxVal - rangeMin.min) / total) * 100;

    rangeFill.style.left = leftPct + '%';
    rangeFill.style.width = (rightPct - leftPct) + '%';

    labelMin.textContent = minVal + 'tk';
    labelMax.textContent = maxVal + 'tk';
}

rangeMin.addEventListener('input', updateSlider);
rangeMax.addEventListener('input', updateSlider);

// Initialize fill
updateSlider.call(rangeMax);

document.querySelectorAll('.btn-option').forEach(btn => {
    btn.addEventListener('click', () => {
        // Find parent group and remove active from others in same group
        const group = btn.closest('.option-group');
        group.querySelectorAll('.btn-option').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // You can also do something with the value here
        console.log('Selected:', btn.dataset.value || btn.dataset.color);
    });
});

document.querySelectorAll('.category-title').forEach(title => {
    title.addEventListener('click', () => {
        const expanded = title.getAttribute('aria-expanded') === 'true';
        title.setAttribute('aria-expanded', !expanded);

        const subList = title.nextElementSibling;
        subList.classList.toggle('active', !expanded);
    });
});

$(document).ready(function () {
    $("#filter").on("change", "input, select, textarea", function () {
        // $("#filter").submit();
    });
});
$('.nav-slider').slick({
    dots: false,
    centerMode: false,
    focusOnSelect: false,
    variableWidth: true,
    infinite: false,
    arrows: false,
});
$('.brand-slider').slick({
    slidesToShow: 1,           // ← adjust as needed
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: true,           // ← as you asked earlier
    centerMode: false,
    focusOnSelect: true,
    variableWidth: true,
    // Custom arrows using your SVGs
    prevArrow: '<button type="button" aria-label="slick-prev" class="slick-prev custom-prev"><svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12L0 6L6 0L7.4 1.4L2.8 6L7.4 10.6L6 12Z" fill="#FFFBFB"/></svg></button>',
    nextArrow: '<button type="button" aria-label="slick-next" class="slick-next custom-next"><svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.4 12L0 10.6L4.6 6L0 1.4L1.4 0L7.4 6L1.4 12Z" fill="#FFFBFB"/></svg></button>'
});
$('.popular-cat-slider').slick({
    slidesToShow: 1,           // ← adjust as needed
    slidesToScroll: 1,
    arrows: true,
    dots: false,
    infinite: true,           // ← as you asked earlier
    centerMode: false,
    focusOnSelect: true,
    variableWidth: true,
    // Custom arrows using your SVGs
    prevArrow: '<button type="button" aria-label="slick-prev" class="slick-prev custom-prev"><svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 12L0 6L6 0L7.4 1.4L2.8 6L7.4 10.6L6 12Z" fill="#FFFBFB"/></svg></button>',
    nextArrow: '<button type="button" aria-label="slick-next" class="slick-next custom-next"><svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.4 12L0 10.6L4.6 6L0 1.4L1.4 0L7.4 6L1.4 12Z" fill="#FFFBFB"/></svg></button>'
});
