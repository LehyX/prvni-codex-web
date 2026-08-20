const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const navigationLinks = document.querySelectorAll('.main-nav a');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  menuButton.querySelector('.sr-only').textContent = open ? 'Zavřít menu' : 'Otevřít menu';
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigationLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Záloha pro pomalá zařízení a celo-stránkové snímky: obsah nikdy nezůstane skrytý.
window.setTimeout(() => {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}, 1200);

const form = document.querySelector('.booking-form');
const submitButton = form.querySelector('.submit-button');
const buttonLabel = submitButton.querySelector('span');
const formStatus = form.querySelector('.form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  submitButton.disabled = true;
  buttonLabel.textContent = 'Odesílám…';
  formStatus.textContent = '';

  window.setTimeout(() => {
    submitButton.classList.add('is-success');
    buttonLabel.textContent = 'Poptávka odeslána';
    formStatus.textContent = 'Děkujeme. Ozveme se vám co nejdříve s návrhem termínu.';
    form.reset();

    window.setTimeout(() => {
      submitButton.disabled = false;
      submitButton.classList.remove('is-success');
      buttonLabel.textContent = 'Odeslat poptávku';
    }, 4500);
  }, 650);
});
