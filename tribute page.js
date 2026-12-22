const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const navLinks = nav.querySelectorAll('a');

document.body.classList.add('js');

function closeMenu() {
    menuToggle.classList.remove('active');
    nav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
}

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('active');

    nav.classList.toggle('open', isOpen);

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
});

navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
    }
});