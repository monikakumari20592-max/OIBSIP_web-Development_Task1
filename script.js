// ==========================================
// Monika's Dream World  |  script.js
// Written by Monika
// ==========================================


// ---- Navbar: sticky shadow on scroll ----
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 48) {
    nav.classList.add('sticky');
  } else {
    nav.classList.remove('sticky');
  }
  highlightNav();
});


// ---- Active nav link based on scroll position ----
const allSections = document.querySelectorAll('section[id]');

function highlightNav() {
  const scrollY = window.scrollY + 110;

  allSections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;

    if (scrollY >= top && scrollY < top + height) {
      link.style.color = 'var(--purple)';
    } else {
      link.style.color = '';
    }
  });
}


// ---- Burger menu toggle ----
const burger  = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger.addEventListener('click', () => {
  const open   = navMenu.classList.toggle('open');
  const spans  = burger.querySelectorAll('span');

  // animate into X
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

// close menu when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});


// ---- Scroll reveal ----
// All elements with data-anim get a staggered fade-in as they enter view

const animEls = document.querySelectorAll('[data-anim]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // stagger siblings so cards appear one after another
    const siblings = [...entry.target.parentElement.children].filter(
      el => el.hasAttribute('data-anim')
    );
    const idx = siblings.indexOf(entry.target);
    entry.target.style.transitionDelay = (idx * 0.1) + 's';

    entry.target.classList.add('show');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.13 });

animEls.forEach(el => revealObserver.observe(el));


// ---- Contact form: validate + show success ----
function handleForm() {
  const name  = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const msg   = document.getElementById('fmsg').value.trim();
  const btn   = document.getElementById('sendBtn');
  const ok    = document.getElementById('formOk');

  // all fields required
  if (!name || !email || !msg) {
    shakeEl(btn);
    return;
  }

  // simple email check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    shakeEl(btn);
    return;
  }

  // success state
  btn.textContent      = 'Sent! 🌸';
  btn.style.background = 'linear-gradient(135deg, #86efac, #34d399)';
  ok.style.display     = 'block';

  // reset after 4 seconds
  setTimeout(() => {
    btn.textContent      = 'Send Message 💌';
    btn.style.background = '';
    ok.style.display     = 'none';
    document.getElementById('fname').value  = '';
    document.getElementById('femail').value = '';
    document.getElementById('fmsg').value   = '';
  }, 4000);
}

// shake effect when form submitted with missing fields
function shakeEl(el) {
  const steps = ['-7px','7px','-5px','5px','-2px','0px'];
  let i = 0;
  const t = setInterval(() => {
    el.style.transform = `translateX(${steps[i]})`;
    i++;
    if (i >= steps.length) {
      clearInterval(t);
      el.style.transform = '';
    }
  }, 55);
}
