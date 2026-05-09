document.getElementById("registrationForm").addEventListener("submit", function(event) {
    // Prevent form from submitting immediately
    event.preventDefault();

    // Get values from the form
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const age = parseInt(document.getElementById("age").value.trim());

    // ---- FULL NAME VALIDATION ----
    const nameParts = fullName.split(" ");
    if (fullName === "" || nameParts.length < 2) {
        alert("Full Name must contain at least 2 words e.g. John Doe");
        return;
    }

    // ---- EMAIL VALIDATION ----
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address e.g. example@domain.com");
        return;
    }

    // ---- PASSWORD VALIDATION ----
    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordPattern.test(password)) {
        alert("Password must be at least 8 characters and include one uppercase letter, one number, and one special character");
        return;
    }

    // ---- CONFIRM PASSWORD VALIDATION ----
    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again");
        return;
    }

    // ---- AGE VALIDATION ----
    if (isNaN(age) || age < 18) {
        alert("You must be 18 or older to register");
        return;
    }

    // ---- SUCCESS ----
    alert("Registration successful! Welcome 🎉");
});