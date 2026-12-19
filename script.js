
/* My Scout Shop - Main JavaScript */

console.log("My Scout Shop is ready!");

// Contact Form
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you for contacting My Scout Shop! We will get back to you soon.");

        contactForm.reset();
    });
}
