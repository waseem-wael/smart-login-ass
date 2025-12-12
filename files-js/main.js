document.addEventListener("DOMContentLoaded", () => {
  // ---------------- SIGNUP PAGE ----------------
  let signUpPage = {
    userName: document.getElementById("userName"),
    userEmail: document.getElementById("userEmail"),
    userPassword: document.getElementById("userPassword"),
    Register: document.getElementById("Register"),
  };

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let successMsg = document.getElementById("successMsg");

  // Regex
  let nameRegex = /^[A-Z][a-zA-Z]{2,11}( [A-Z][a-zA-Z]{2,11})?$/;
  let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;
  let passwordRegex = /^(?=.*[A-Za-z])[A-Za-z0-9]{8,16}$/;

  if (signUpPage.Register) {
    signUpPage.Register.addEventListener("click", () => {
      let nameValue = signUpPage.userName.value.trim();
      let emailValue = signUpPage.userEmail.value.trim();
      let passwordValue = signUpPage.userPassword.value.trim();

      let isValid = true;

      if (!nameRegex.test(nameValue)) {
        nameError.textContent =
          "The name must begin with a capital letter, be 3-12 letters long, and may contain only one space.";
        isValid = false;
      } else {
        nameError.textContent = "";
      }

      if (!emailRegex.test(emailValue)) {
        emailError.textContent = "The email must contain @ and end with .com";
        isValid = false;
      } else {
        emailError.textContent = "";
      }

      if (!passwordRegex.test(passwordValue)) {
        passwordError.textContent =
          "Password must be 8-16 chars, contain at least one letter, no spaces.";
        isValid = false;
      } else {
        passwordError.textContent = "";
      }

      if (!isValid) return;

      let newUser = {
        name: nameValue,
        email: emailValue,
        password: passwordValue,
      };

      let users = JSON.parse(localStorage.getItem("users")) || [];

      let emailExists = users.some((user) => user.email === newUser.email);
      if (emailExists) {
        emailError.textContent = "This account already exists";
        return;
      }

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      successMsg.style.display = "block";

      signUpPage.userName.value = "";
      signUpPage.userEmail.value = "";
      signUpPage.userPassword.value = "";

      setTimeout(() => {
        successMsg.style.display = "none";
      }, 2000);
    });
  }

  // ---------------- LOGIN PAGE ----------------
  let emailInput = document.getElementById("email");
  let passwordInput = document.getElementById("password");
  let loginBtn = document.getElementById("logInAcccount");
  let createAccountBtn = document.getElementById("createAccount");
  let loginError = document.getElementById("loginError"); // رسالة الخطأ الجديدة

  if (createAccountBtn) {
    createAccountBtn.addEventListener("click", () => {
      window.location.href = "files-html/sign-up.html";
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      let emailValue = emailInput.value.trim();
      let passwordValue = passwordInput.value.trim();

      let users = JSON.parse(localStorage.getItem("users")) || [];

      let user = users.find(
        (u) => u.email === emailValue && u.password === passwordValue
      );

      if (user) {
        loginError.textContent = ""; // مسح أي رسالة خطأ سابقة
        localStorage.setItem("loggedInUser", user.email);
        window.location.href = "files-html/home.html";
      } else {
        loginError.textContent = "Email or password is incorrect!";
      }
    });
  }

  let goToLogin = document.getElementById("pageLogIn");
  if (goToLogin) {
    goToLogin.addEventListener("click", () => {
      window.location.href = "../index.html";
    });
  }

  // ---------------- HOME PAGE ----------------
  let howUserName = document.getElementById("howUserName");
  let logOutBtn = document.getElementById("logOut");

  if (howUserName) {
    let loggedInEmail = localStorage.getItem("loggedInUser");
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find((u) => u.email === loggedInEmail);

    if (user) {
      howUserName.textContent = user.name;
    } else {
      window.location.href = "../index.html";
    }
  }

  if (logOutBtn) {
    logOutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      window.location.href = "../index.html";
    });
  }
});
