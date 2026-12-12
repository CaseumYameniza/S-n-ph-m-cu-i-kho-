const userStorage = JSON.parse(localStorage.getItem("userStorage")) || [];
const email1 = document.getElementById("email1")
const passwordInput1 = document.getElementById("password1")
const btn1 = document.getElementById("toggle1")
const loginForm =document.getElementById("loginForm")

    btn1.addEventListener("click", () => {
        const passwordHide1 = passwordInput1.type === "password";
        passwordInput1.type = passwordHide1 ? "text" : "password";
        btn1.textContent =passwordHide1 ? "Hide" : "Show";
    });  
loginForm.addEventListener("submit", (e) =>{
    e.preventDefault();
    for (let i=0; i<userStorage.length; i++){
        if(email1.value.trim() == userStorage[i].email){
            let id = i;
            if(passwordInput1.value == userStorage[id].password){
                alert("Login successful.");
                localStorage.setItem("username", JSON.stringify(email1.value.trim()))  
                window.location.replace("index.html");
            } else {
                e.preventDefault();
                alert("Password or email is not true. Please try again");
                return;
            };
            break;
        };
    };
})