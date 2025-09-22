// Handle Student Login
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("studentEmail").value;
    let password = document.getElementById("studentPassword").value;

    // DEMO: accept any email/password
    if (email && password) {
        window.location.href = "dashboard.html"; // redirect
    } else {
        alert("Please fill all fields.");
    }
});

// Handle Admin Login
document.getElementById("adminForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("adminEmail").value;
    let password = document.getElementById("adminPassword").value;
    if (email && password) {
        alert("Admin login successful! (Demo only)");
    } else {
        alert("Please fill all fields.");
    }
});