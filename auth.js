// SIGNUP LOGIC
if (window.location.pathname.includes("signup.html")) {

    document.querySelector("form").addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (name === "" || email === "" || password === "" || confirmPassword === "") {
            alert("All fields are required");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        let userData = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(userData));

        alert("Signup Successful!");
        window.location.href = "index.html";
    });

}


// LOGIN LOGIC
if (window.location.pathname.includes("index.html")) {

    document.querySelector("form").addEventListener("submit", function(e) {
        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            alert("No user found. Please signup first.");
            return;
        }

        if (email === storedUser.email && password === storedUser.password) {
            alert("Login Successful!");

            localStorage.setItem("isLoggedIn", "true");

            window.location.href = "home.html";
        } else {
            alert("Invalid email or password");
        }

    });

}