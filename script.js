document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

const links = document.querySelectorAll(".nav-links a");

for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

const sections = document.querySelectorAll(".reveal");

function updatePage() {
  let currentId = "";

  for (let i = 0; i < sections.length; i++) {
    const top = sections[i].getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      sections[i].classList.add("visible");
    }

    if (top < 150) {
      currentId = sections[i].id;
    }
  }

  for (let i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === "#" + currentId) {
      links[i].classList.add("active");
    } else {
      links[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", updatePage);
updatePage();
