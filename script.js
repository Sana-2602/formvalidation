function registerUser() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({
        name: username,
        email: email
    });

    localStorage.setItem("users", JSON.stringify(users));

    // Redirect to success page
    window.location.href = "success.html";
    return false;
}