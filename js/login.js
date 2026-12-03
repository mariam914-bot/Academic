// Demo Accounts
const accounts = [
    {
        universityId: "202410",
        name: "Student Name",
        password: "Student123",
        role: "student"
    },
    {
        universityId: "900001",
        name: "TA Name",
        password: "TA123",
        role: "ta"
    }
];
// Login Form
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const universityId = document.getElementById("universityId").value.trim();
    const password = document.getElementById("password").value;

    const roleInput = document.querySelector('input[name="role"]:checked');

    if (!roleInput) {
        loginMessage.textContent = "Please select account type.";
        return;
    }

    const selectedRole = roleInput.value;

    const account = accounts.find(function (user) {
        return user.universityId === universityId &&
            user.password === password &&
            user.role === selectedRole;
    });

    if (!account) {
        loginMessage.textContent = "Invalid University ID or Password.";
        return;
    }
    sessionStorage.setItem("userRole", account.role);
sessionStorage.setItem("universityId", account.universityId);
sessionStorage.setItem("studentName", account.name);

    loginMessage.style.color = "#198754";
    loginMessage.textContent = "Login successful!";

    if (account.role === "student") {
        window.location.href = "pages/student-dashboard.html";
    } else {
        window.location.href = "pages/ta-dashboard.html";
    }
});