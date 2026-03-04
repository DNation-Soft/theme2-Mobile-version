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

$('.nav-slider').slick({
    dots: false,
    centerMode: false,
    focusOnSelect: false,
    variableWidth: true,
    infinite: false,
    arrows: false,
});
