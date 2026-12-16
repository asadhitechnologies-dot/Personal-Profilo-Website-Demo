
// ======================================
// ASADHI NANDINI - PERSONAL PORTFOLIO
// JavaScript Functionality
// ======================================

// 1. Automatically Update Footer Year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. Contact Form Functionality

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get user input values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Check empty fields
        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";

            return;
        }

        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";
            formMessage.style.color = "red";

            return;
        }

        // Display success message
        formMessage.textContent =
            "Thank you, " + name + "! Your message has been submitted successfully.";

        formMessage.style.color = "green";

        // Clear form fields
        contactForm.reset();

    });

}
