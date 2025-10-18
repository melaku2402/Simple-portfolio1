// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const closeMenu = document.querySelector(".close-menu");

menuToggle.addEventListener("click", () => {
  navLinks.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  navLinks.classList.remove("active");
});

// Close menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Check for saved theme or prefer color scheme
if (
  localStorage.getItem("theme") === "dark" ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches &&
    !localStorage.getItem("theme"))
) {
  document.body.classList.add("dark-mode");
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    localStorage.setItem("theme", "light");
  }
});

// Tab functionality
const tabHeaders = document.querySelectorAll(".tab-header");
const tabContents = document.querySelectorAll(".tab-content");

tabHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    // Remove active class from all headers and contents
    tabHeaders.forEach((h) => h.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked header
    header.classList.add("active");

    // Show corresponding content
    const tabId = header.getAttribute("data-tab") + "-tab";
    document.getElementById(tabId).classList.add("active");
  });
});

// Portfolio filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"));

    // Add active class to clicked button
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    portfolioItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "block";
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        }, 10);
      } else {
        item.style.opacity = "0";
        item.style.transform = "scale(0.8)";
        setTimeout(() => {
          item.style.display = "none";
        }, 300);
      }
    });
  });
});

// Animate skill bars when scrolled into view
const skillBars = document.querySelectorAll(".skill-progress");

function animateSkillBars() {
  skillBars.forEach((bar) => {
    const barPosition = bar.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;

    if (barPosition < screenPosition) {
      const width = bar.getAttribute("data-width");
      bar.style.width = width + "%";
    }
  });
}

// Initialize skill bars with 0 width
skillBars.forEach((bar) => {
  bar.style.width = "0%";
});

// Header scroll effect
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  const scrollTop = window.pageYOffset;

  if (scrollTop > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  // Animate skill bars
  animateSkillBars();

  // Scroll to top button
  const scrollTopBtn = document.querySelector(".scroll-top");
  if (scrollTop > 300) {
    scrollTopBtn.classList.add("active");
  } else {
    scrollTopBtn.classList.remove("active");
  }
});

// Scroll to top functionality
document.querySelector(".scroll-top").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Typed.js initialization
const typed = new Typed(".typed-text", {
  strings: [
    "responsive websites",
    "web applications",
    "mobile apps",
    "user experiences",
    "digital solutions",
  ],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  loop: true,
});

// ========== EMAILJS INTEGRATION START ==========
// EmailJS Configuration - REPLACE WITH YOUR ACTUAL IDs
const EMAILJS_CONFIG = {
  SERVICE_ID: "service_t2iga5f",
  TEMPLATE_ID: "template_bpxf3ip",
  PUBLIC_KEY: "a00bj6UDGQjp9aPN8",
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

// Form submission - FIXED VERSION
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form data using FormData (more reliable)
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const from_email = formData.get("from_email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  // Get submit button
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;

  // Validation
  if (!name || !from_email || !subject || !message) {
    showMessage("❌ Please fill in all fields.", "error");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(from_email)) {
    showMessage("❌ Please enter a valid email address.", "error");
    return;
  }

  // Show loading state
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  submitBtn.disabled = true;
  formMessage.textContent = "Sending your message...";
  formMessage.className = "";

  // Prepare email data
  const templateParams = {
    name: name,
    from_email: from_email,
    subject: subject,
    message: message,
    to_email: "melakuadane54@gmail.com",
    date: new Date().toLocaleString(),
  };

  console.log("Sending email with data:", templateParams);

  // Send email using EmailJS
  emailjs
    .send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
    .then(function (response) {
      console.log("SUCCESS!", response.status, response.text);
      showMessage(
        "✅ Thank you! Your message has been sent successfully.",
        "success"
      );
      contactForm.reset();
    })
    .catch(function (error) {
      console.error("FAILED...", error);
      showMessage(
        "❌ Sorry, there was an error. Please email me directly at melakuadane2025@gmail.com",
        "error"
      );
    })
    .finally(function () {
      // Reset button
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    });
});

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = type;

  // Clear success messages after 5 seconds
  if (type === "success") {
    setTimeout(() => {
      formMessage.textContent = "";
      formMessage.className = "";
    }, 5000);
  }
}
// Initialize skill bars on page load if already in view
window.addEventListener("load", animateSkillBars);
