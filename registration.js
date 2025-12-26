// registration.js

// Get input fields correctly (based on your signup.html structure)
const emailInput = document.querySelector('input[name="email"]');   // Email or Phone
const passwordInput = document.querySelector('input[name="password"]');
const signupButton = document.querySelector('.primary-btn'); // "Create Account" button

if (signupButton) {
    signupButton.addEventListener("click", (e) => {
        e.preventDefault();

        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();

        // Validation: Email AND Password must not be empty
        if (!emailValue || !passwordValue) {
            alert("please fill atleast yor mail and pasword");
            return;
        }

        // Get existing users from localStorage
        let users = JSON.parse(localStorage.getItem("mydatabase")) || [];

        // Create new user object
        let newUser = {
            email: emailValue,
            password: passwordValue
        };

        // Add new user to array
        users.push(newUser);

        // Save back to localStorage
        localStorage.setItem("mydatabase", JSON.stringify(users));
        console.log("Saved users:", users);

        // Alert + Redirect to login page
        alert("Registration successful. Redirecting to login page.");
        window.location.href = "login.html";
    });
}
