// sign up
var signUpName = document.querySelector(".sign-up-name");
var signUpEmail = document.querySelector(".sign-up-email");
var signUpPassword = document.querySelector(".sign-up-password");
// log in
var logInEmail = document.querySelector(".log-in-email");
var logInPassword = document.querySelector(".log-in-password");

var form = document.querySelectorAll("form");
var loginBtn = document.querySelector(".login-btn");
var signUpBtn = document.querySelector(".sign-up-button");
var signInBtn = document.querySelector(".sign-in-button");
var logIn = document.querySelector(".login");
var signUp = document.querySelector(".signup-btn");
var rowData = document.querySelector(".inputs");
var alertLogIn = document.querySelector(".login-alert");
var alertSignUp = document.querySelector("#success");
var alertSignUpFailed = document.querySelector("#existEmail");
var alertLogInFailed = document.querySelector(".login-alert-failed");
var arrayInput = [];
if (localStorage.getItem("userArray") != null) {
    arrayInput = JSON.parse(localStorage.getItem("userArray"));
}
// localStorage.clear();
function userAdd() {
    if (validationSignUp()) {
        var input = {
            name: signUpName.value,
            email: signUpEmail.value,
            password: signUpPassword.value
        }
        arrayInput.push(input);
        localStorage.setItem("userArray", JSON.stringify(arrayInput));
    }
}

function displayInfoUser(user) {
    var cartona = "";
    cartona = `
    <nav class="navbar p-0 navbar-expand-lg shadow-xl">
    <div class="container">
        <a class="navbar-brand text-white" href="#">SMART LOGIN</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav ms-auto">
            <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="#">
                <button class="btn btn-outline-warning text-white opacity-75 p-2 py-2 logout">Logout</button></a>

        </ul>
        </div>
    </div>
    </nav>
    <div class="info-user">
        <div class="container p-5 d-flex justify-content-center align-items-center">
            <div class="user shadow-xl w-75 p-5">
            <h2 class="h1 text-center text-dark-blue">Welcome ${user.name}</h2>
            </div>
        </div>
    </div>`
    rowData.innerHTML = cartona;
    var logOut = document.querySelector(".logout");
    logOut.addEventListener("click", function () {
        rowData.classList.add("d-none");
        logIn.classList.remove("d-none");
    })
}
console.log(arrayInput.length);

function checkAccount() {
if (!validationLogIn()) {
        alertLogInFailed.innerHTML = "Please enter valid email and password format";
        alertLogInFailed.classList.remove("d-none");
        alertLogIn.classList.add("d-none");
        return false; 
    }

    // 2. check if the account exists
    var foundUser = "";
    for (var i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i].email === logInEmail.value && arrayInput[i].password === logInPassword.value) {
            foundUser = arrayInput[i];
            // break;
        }
    }

    if (foundUser) {
        alertLogIn.innerHTML = "success";
        alertLogIn.classList.remove("d-none");
        alertLogInFailed.classList.add("d-none");
        logIn.classList.add("d-none");
        rowData.classList.remove("d-none");
        displayInfoUser(foundUser);
    } else {
        alertLogInFailed.innerHTML = "The email or password is not correct";
        alertLogInFailed.classList.remove("d-none");
        alertLogIn.classList.add("d-none");
    }
}
for (var i = 0; i < form.length; i++) {
    form[i].addEventListener("submit", function (e) {
        e.preventDefault();
    })
}


loginBtn.addEventListener("click", function () {
 checkAccount();
}


)

signUp.addEventListener("click", function () {
    for (var i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i].email === signUpEmail.value) {
            alertSignUpFailed.classList.remove("d-none");
            return false;
        }
        // else{
        //     alertSignUpFailed.classList.add("d-none");

        // }
    }
    if (validationSignUp()) {
        userAdd();
        alertSignUp.classList.remove("d-none");
        alertSignUpFailed.classList.add("d-none");
    }
    
});



signUpBtn.addEventListener("click", function () {
    logIn.nextElementSibling.classList.remove("d-none");
    logIn.classList.add("d-none");
    clearInput();
}

)

signInBtn.addEventListener("click", function () {
    logIn.nextElementSibling.classList.add("d-none");
    logIn.classList.remove("d-none");

})


signUpName.addEventListener("input", function () {
    validationName(signUpName);
})

signUpEmail.addEventListener("input", function () {
    validationEmail(signUpEmail);
})

signUpPassword.addEventListener("input", function () {
    validationPassword(signUpPassword);
})
logInPassword.addEventListener("input", function () {
    validationPassword(logInPassword);
})
logInEmail.addEventListener("input", function () {
    validationEmail(logInEmail);

})

function clearInput() {
    signUpName.value = "";
    signUpEmail.value = "";
    signUpPassword.value = "";
    signUpName.classList.remove("is-valid");
    signUpEmail.classList.remove("is-valid");
    signUpPassword.classList.remove("is-valid");

}

function validationName(input) {
    var regex = /^[a-z0-9_-]{3,15}$/
    if (regex.test(input.value) == true) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        return true;
    }

    else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }
}

function validationEmail(input) {
    var regex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/
    if (regex.test(input.value) == true) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        return true;
    }

    else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }
}

function validationPassword(input) {
    var regex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
    if (regex.test(input.value) == true) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        return true;
    }

    else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
        return false;
    }
}
function validationSignUp() {
    if (validationName(signUpName) && validationEmail(signUpEmail) && validationPassword(signUpPassword)) {
        return true;
    }
    else {
        return false;
    }
}

function validationLogIn() {
    if (validationEmail(logInEmail) && validationPassword(logInPassword)) {
        return true;
    }
    else {
        return false;
    }
}