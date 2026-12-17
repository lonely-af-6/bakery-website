const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle && navLinks) {menuToggle.addEventListener("click", function () {navLinks.classList.toggle("active");
    const isExpanded = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isExpanded);
});
}

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {contactForm.addEventListener("submit", function(event) {event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !subject || !message) {formFeedback.textContent =
        "Please fill in all fields."; return;
    }
    if (!email.includes("@") || !email.includes(".")) {formFeedback.textContent = "Please enter a valid email address."; return;}
    formFeedback.textContent = "Your form has been validated successfully!";
    contactForm.reset();
});}