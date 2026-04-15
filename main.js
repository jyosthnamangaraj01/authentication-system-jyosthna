// protect page
if (!localStorage.getItem("isLoggedIn")) {
    window.location.href = "index.html";
}

// show user info
let user = JSON.parse(localStorage.getItem("user"));

document.getElementById("userInfo").innerText =
    "Hello " + user.name + " (" + user.email + ")";

// logout
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}