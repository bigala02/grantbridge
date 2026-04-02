const navbarToggle = document.querySelector(".navbar-toggle");
const navMenue = document.querySelector(".nav-menue");

navbarToggle.addEventListener("click", () => {
  navbarToggle.classList.toggle("active");
  navMenue.classList.toggle("active");
});

const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  successMsg.textContent = "✅ Message sent successfully!";
  form.reset();
});
