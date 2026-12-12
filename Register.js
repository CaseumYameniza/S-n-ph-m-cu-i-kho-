//Register
const email = document.getElementById("email")
  const passwordInput = document.getElementById("password");
  const verifyPasswordInput = document.getElementById("verifyPassword");
  const btn = document.getElementById("toggle");
  const registerForm = document.getElementById("registerForm");
  let userStorage = JSON.parse(localStorage.getItem("userStorage")) || [];

  btn.addEventListener("click", () => {
    const passwordHide = passwordInput.type === "password";
    const verifyPasswordHide = verifyPasswordInput.type === "password";
    passwordInput.type = passwordHide ? "text" : "password";
    verifyPasswordInput.type = verifyPasswordHide ? "text" : "password";
    btn.textContent =passwordHide ? "Hide" : "Show";
  }); 


  
  registerForm.addEventListener("submit", (e) =>{
    e.preventDefault();
    if (passwordInput.value !== verifyPasswordInput.value){
        alert("Password and Verify password is not match!");
        return;
    } else if(passwordInput.value.length < 8 || passwordInput.value.length > 20){
      alert("Password length must be 8 to 20!");
      return;
    };
    if (userStorage.some(u => u.email === email.value.trim())) {
        alert("Email already registered!");
        return;
    };
    let user = {
        id: userStorage.length + 1,
        email: email.value.trim(),
        password: passwordInput.value,
    }
    userStorage.push(user)
    localStorage.setItem("userStorage", JSON.stringify(userStorage));
    alert("Register successful!");
    window.location.replace("Login.html")
  })

