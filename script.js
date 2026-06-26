const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (name === "" || email === "" || message === "") {
        alert("Please fill in all the fields.");
        return;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Success Message
    successMessage.innerHTML = "✅ Thank you! Your message has been sent successfully.";
    successMessage.style.color = "green";

    // Reset Form
    contactForm.reset();

    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.innerHTML = "";
    }, 5000);

});

// Highlight active navigation link while scrolling
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

// Welcome alert (only once per browser)
window.onload = function() {

    if (!localStorage.getItem("visited")) {

        alert("🏋️ Welcome to ABC Fitness Gym! Stay Fit, Stay Healthy!");

        localStorage.setItem("visited", "true");
    }

};