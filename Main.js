const icon = document.getElementById("Icon");
const stored = localStorage.getItem("username");
const playButton1 = document.getElementById("FlappyPlayButton");
const playButton2 = document.getElementById("MemoryPlayButton");
const playButton3 = document.getElementById("SnakePlayButton");
const watchButton = document.getElementById("CinemaButton");
const usernamePopUp = document.getElementById("UsernamePopUp");

playButton3.addEventListener("click", () =>{
    window.open("Snake-Game-master/home.html")
})
playButton2.addEventListener("click", () =>{
    window.open("memory-game-master/index.html")
})
playButton1.addEventListener("click", () =>{
    window.open("JS-Flappy-Bird-master/index.html")
})
watchButton.addEventListener("click", () =>{
    window.open("Cinema.html")
})

if (!stored) {
    window.location.replace("Login.html");
}
const username = JSON.parse(stored);
icon.textContent = username[0].toUpperCase();
const logOut = document.getElementById("LogOut");
const logOutPopUp = document.getElementById("logOutPopUp");
const confirmLogOut = document.getElementById("confirmLogOut")

icon.addEventListener("click",(e) => {
    e.stopPropagation();
    logOutPopUp.classList.toggle("show");
    usernamePopUp.textContent = stored;
});
confirmLogOut.addEventListener("click",() => {
    localStorage.removeItem("username");
    window.location.replace("Login.html");
})
document.addEventListener("click", () => {
    logOutPopUp.classList.remove("show")
})
