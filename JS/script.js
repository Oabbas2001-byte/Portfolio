const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});


const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, observerOptions);


const hiddenElements = document.querySelectorAll('.project-card, .cert-card, .tech-icon, .about-left, .about-right');

hiddenElements.forEach((el) => {
  el.classList.add('hidden'); 
  observer.observe(el);
});

function openCertModal(imgSrc, pdfSrc) {
  document.getElementById("certModalImg").src = imgSrc;
  document.getElementById("certDownloadBtn").href = pdfSrc;
  document.getElementById("certModal").style.display = "flex";
}

function closeCertModal(event) {
  if (
    event.target.id === "certModal" ||
    event.target.classList.contains("cert-close")
  ) {
    document.getElementById("certModal").style.display = "none";
  }
}