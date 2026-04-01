const body = document.body;
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const themeToggle = document.getElementById("themeToggle");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const slides = document.querySelectorAll(".testimonial");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const faqItems = document.querySelectorAll(".faq-item");
const faqButtons = document.querySelectorAll(".faq-q");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

let slideIndex = 0;
let slideTimer;

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");
  });
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  const start = performance.now();
  const duration = 1400;

  const step = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    element.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.textContent = `${target}+`;
    }
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.45 });

counters.forEach((item) => counterObserver.observe(item));

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;

    projects.forEach((project) => {
      const isVisible = filter === "all" || project.dataset.category === filter;
      project.classList.toggle("hidden", !isVisible);
    });
  });
});

const showSlide = (index) => {
  slides.forEach((slide, current) => {
    slide.classList.toggle("active", current === index);
  });
};

const nextSlide = () => {
  slideIndex = (slideIndex + 1) % slides.length;
  showSlide(slideIndex);
};

const prevSlide = () => {
  slideIndex = (slideIndex - 1 + slides.length) % slides.length;
  showSlide(slideIndex);
};

const resetTimer = () => {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
};

if (slides.length) {
  showSlide(slideIndex);
  resetTimer();
}

if (next) {
  next.addEventListener("click", () => {
    nextSlide();
    resetTimer();
  });
}

if (prev) {
  prev.addEventListener("click", () => {
    prevSlide();
    resetTimer();
  });
}

faqButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const item = faqItems[index];
    const isOpen = item.classList.contains("open");
    faqItems.forEach((faq) => faq.classList.remove("open"));
    if (!isOpen) {
      item.classList.add("open");
    }
  });
});

if (faqItems[0]) {
  faqItems[0].classList.add("open");
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name")?.toString().trim() || "друг";
    const type = formData.get("type")?.toString() || "проект";
    formMessage.textContent = `${name}, заявка на "${type}" принята. Этот блок можно подключить к реальной отправке данных.`;
    contactForm.reset();
  });
}
