const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const scrollTopBtn = document.getElementById("scrollTop");
const reveals = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const sections = document.querySelectorAll("section[id]");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const cursorGlow = document.querySelector(".cursor-glow");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  hamburger.classList.toggle("active");
  const isExpanded = hamburger.classList.contains("active");
  hamburger.setAttribute("aria-expanded", isExpanded);
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }

  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(item => revealObserver.observe(item));

let counterStarted = false;

function runCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const increment = Math.max(1, Math.ceil(target / 60));
    let count = 0;

    const updateCount = () => {
      count += increment;
      if (count < target) {
        counter.innerText = count;
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  });
}

const highlightsSection = document.getElementById("highlights");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterStarted) {
      runCounters();
      counterStarted = true;
    }
  });
}, {
  threshold: 0.3
});

counterObserver.observe(highlightsSection);

document.addEventListener("mousemove", (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

function setError(input, message) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector(".error");
  errorElement.innerText = message;
  input.style.borderColor = "#b34b4b";
}

function clearError(input) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector(".error");
  errorElement.innerText = "";
  input.style.borderColor = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  let isValid = true;

  if (name.value.trim() === "") {
    setError(name, "Please enter your name.");
    isValid = false;
  } else {
    clearError(name);
  }

  if (email.value.trim() === "") {
    setError(email, "Please enter your email.");
    isValid = false;
  } else if (!validateEmail(email.value.trim())) {
    setError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(email);
  }

  if (subject.value.trim() === "") {
    setError(subject, "Please enter a subject.");
    isValid = false;
  } else {
    clearError(subject);
  }

  if (message.value.trim() === "") {
    setError(message, "Please enter your message.");
    isValid = false;
  } else if (message.value.trim().length < 10) {
    setError(message, "Message should be at least 10 characters long.");
    isValid = false;
  } else {
    clearError(message);
  }

  if (isValid) {
    formStatus.textContent = "Message validated successfully. This frontend form is ready for backend integration.";
    formStatus.style.color = "#52372b";
    contactForm.reset();
  } else {
    formStatus.textContent = "Please fix the errors above and try again.";
    formStatus.style.color = "#b34b4b";
  }
});