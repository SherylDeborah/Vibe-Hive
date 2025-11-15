document.getElementById("registerForm")?.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;
    let err = document.getElementById("error");

    if (name.length < 3) {
        err.textContent = "Name must be at least 3 characters.";
        return;
    }
    if (!email.includes("@")) {
        err.textContent = "Invalid email address.";
        return;
    }
    if (password !== confirm) {
        err.textContent = "Passwords do not match!";
        return;
    }

    err.style.color = "green";
    err.textContent = "Registration Successful!";
});

document.getElementById("loginForm")?.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let err = document.getElementById("loginError");

    if (!email || !password) {
        err.textContent = "Please fill all fields!";
        return;
    }

    err.style.color = "green";
    err.textContent = "Login Successful!";
});
