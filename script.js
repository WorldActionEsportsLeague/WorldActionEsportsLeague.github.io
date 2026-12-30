const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('nav');

// keep the mobile menu usable with a keyboard or touch
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
