// login.js

// Select the login form
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Get entered values
        const emailValue = loginForm.querySelector('input[type="text"]').value.trim();
        const passwordValue = loginForm.querySelector('input[type="password"]').value.trim();

        console.log("Entered email:", emailValue);
        console.log("Entered password:", passwordValue);

        // Basic empty check
        if (!emailValue || !passwordValue) {
            alert("please fill atleast yor mail and pasword");
            return;
        }

        // Read users from localStorage
        let users = JSON.parse(localStorage.getItem("mydatabase")) || [];
        console.log("Users from localStorage:", users);

        if (users.length === 0) {
            alert("No users found. Please register first.");
            return;
        }

        // Check if user exists (email + password match)
        const matchedUser = users.find(user =>
            user.email === emailValue && user.password === passwordValue
        );

        console.log("Matched user:", matchedUser);

        if (!matchedUser) {
            alert("Incorrect email or password");
            return;
        }

        // SUCCESS
        alert("logedin");
        window.location.href = "homepage.html";  // Redirect after login
    });
}
