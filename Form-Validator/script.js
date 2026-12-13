

const contactForm = document.getElementById("contactForm");



contactForm.addEventListener("submit", function(event) {

  
    event.preventDefault();


    // Get input values
    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Get error message elements
    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const phoneError = document.getElementById("phoneError");

    const subjectError = document.getElementById("subjectError");

    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");


    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";


    
    let isValid = true;


    
    if (fullName === "") {

        nameError.textContent = "Please enter your full name.";

        isValid = false;

    }


    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Email address is required.";

        isValid = false;

    }
    else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

        isValid = false;

    }


    
    const phonePattern = /^\+?[0-9]+$/;

    if (phone === "") {

        phoneError.textContent = "Phone number is required.";

        isValid = false;

    }
    else if (!phonePattern.test(phone)) {

        phoneError.textContent =
            "Enter digits only, with an optional leading +.";

        isValid = false;

    }


   
    if (subject === "") {

        subjectError.textContent = "Please enter a subject.";

        isValid = false;

    }


    
    if (message === "") {

        messageError.textContent = "Please enter your message.";

        isValid = false;

    }
    else if (message.length < 10) {

        messageError.textContent =
            "Message must contain at least 10 characters.";

        isValid = false;

    }

    if (isValid) {

        successMessage.textContent =
            "Success! Your message has been submitted successfully.";

        
        contactForm.reset();

    }

});
