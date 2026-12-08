document.getElementById("year").textContent = new Date().getFullYear();

const menuLinks = document.querySelectorAll(".nav-links a");
const pageSections = document.querySelectorAll(".reveal");

function updateOnScroll() {
  let sectionOnScreen = "";

  for (let i = 0; i < pageSections.length; i++) {
    const distanceFromTop = pageSections[i].getBoundingClientRect().top;

    if (distanceFromTop < window.innerHeight - 100) {
      pageSections[i].classList.add("visible");
    }

    if (distanceFromTop < 150) {
      sectionOnScreen = pageSections[i].id;
    }
  }

  for (let i = 0; i < menuLinks.length; i++) {
    if (menuLinks[i].getAttribute("href") === "#" + sectionOnScreen) {
      menuLinks[i].classList.add("active");
    } else {
      menuLinks[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", updateOnScroll);
updateOnScroll();
