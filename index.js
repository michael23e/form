document.getElementById("signup-form").addEventListener("submit", function (e) {

    e.preventDefault();

    let firstname = document.getElementById("firstName").value.trim();
    let lastname = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let valid = true;

    // clear errors
    document.getElementById("firstnameError").innerText = "";
    document.getElementById("lastNameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";


    // first name validation

    if (firstname === "") { 
        document.getElementById("firstnameError").innerText =
        "First name cannot be empty";
        valid = false;
    }
    else if (firstname.length < 3) {
        document.getElementById("firstnameError").innerText =
        "First name must not be less than three";
        valid = false;
    }


    if (lastname === "") {
        document.getElementById("lastNameError").innerText =
        "Last name cannot be empty";
        valid = false;
    }
    else if (lastname.length < 3) {
        document.getElementById("lastNameError").innerText =
        "Last name must not be less than three";
        valid = false;
    }


    if (!validateEmail(email)) {
        document.getElementById("emailError").innerText =
        "Please enter a valid email address";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText =
        "Password must be at least 6 characters";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
    }

});


function validateEmail(email) {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// const button = document.getElementById("button");

// const firstName = document.getElementById("firstName");
// const lastName = document.getElementById("lastName");
// const email = document.getElementById("email");
// const password = document.getElementById("password");

// button.addEventListener("click", function () {
//     if (firstName.value === "") {
//         alert("First Name cannot be empty");
//         return;
//     }

//     if (lastName.value === "") {
//         alert("Last Name cannot be empty");
//         return;
//     }
//     if (email.value === "") {
//         alert("Email cannot be empty");
//         return;
//     }

//     if (password.value === "") {
//         alert("Password cannot be empty");
//         return;
//     }

// });