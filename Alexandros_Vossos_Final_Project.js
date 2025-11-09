// AOS animations
AOS.init();

// hamburger menu
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

// scroll to top
window.onscroll = function () {
  const btn = document.getElementById("topBtn");
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// contact form
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Παρακαλώ συμπληρώστε όλα τα πεδία.");
    return false;
  }

  if (!email.includes('@')) {
    alert("Εισάγετε έγκυρο email.");
    return false;
  }

  alert("Το μήνυμά σας στάλθηκε με επιτυχία!");
  return false;
}

// hide hero when scroll
window.addEventListener('scroll', function () {
  const heroText = document.getElementById('heroText');
  const hero = document.querySelector('.hero');
  const offset = hero.offsetHeight * 0.7;

  if (window.scrollY > offset) {
    heroText.classList.add('hidden');
  } else {
    heroText.classList.remove('hidden');
  }
});