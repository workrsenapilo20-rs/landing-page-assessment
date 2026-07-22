const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    successMessage.textContent = "";

    clearErrors();

    let isValid = true;

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required.");
        isValid = false;
    }

    if (emailInput.value.trim() === "") {
        showError(emailInput, "Email is required.");
        isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email.");
        isValid = false;
    }

    if (phoneInput.value.trim() === "") {
        showError(phoneInput, "Phone number is required.");
        isValid = false;
    } else if (!validatePhone(phoneInput.value.trim())) {
        showError(phoneInput, "Please enter a valid phone number.");
        isValid = false;
    }

    if (messageInput.value.trim() === "") {
        showError(messageInput, "Message is required.");
        isValid = false;
    }

    if (isValid) {

        successMessage.textContent =
            "Your message has been sent successfully!";

        form.reset();
    }

});

function showError(input, message) {

    input.classList.add("input-error");

    input.nextElementSibling.textContent = message;

}

function clearErrors() {

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    document.querySelectorAll("input, textarea").forEach(field => {
        field.classList.remove("input-error");
    });

}

function validateEmail(email) {

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);

}

function validatePhone(phone) {

    const phoneRegex =
        /^[0-9+\-\s()]{7,20}$/;

    return phoneRegex.test(phone);

}


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle.querySelector("i");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    });
}