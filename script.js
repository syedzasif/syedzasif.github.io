document.getElementById("year").textContent = new Date().getFullYear();

const menuLinks = document.querySelectorAll(".menu-links a");
const pageSections = document.querySelectorAll(".fade-in");

function updateOnScroll() {
  let sectionOnScreen = "";

  for (let i = 0; i < pageSections.length; i++) {
    const distanceFromTop = pageSections[i].getBoundingClientRect().top;

    if (distanceFromTop < window.innerHeight - 100) {
      pageSections[i].classList.add("shown");
    }

    if (distanceFromTop < 150) {
      sectionOnScreen = pageSections[i].id;
    }
  }

  for (let i = 0; i < menuLinks.length; i++) {
    if (menuLinks[i].getAttribute("href") === "#" + sectionOnScreen) {
      menuLinks[i].classList.add("current");
    } else {
      menuLinks[i].classList.remove("current");
    }
  }
}

window.addEventListener("scroll", updateOnScroll);
updateOnScroll();
