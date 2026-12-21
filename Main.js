const icon = document.getElementById("Icon");
const stored = localStorage.getItem("username");
const playButton1 = document.getElementById("FlappyPlayButton");
const playButton2 = document.getElementById("MemoryPlayButton");
const playButton3 = document.getElementById("SnakePlayButton");
const playButton4 = document.getElementById("ChessPlayButton");
const playButton5 = document.getElementById("MathPlayButton");
const watchButton = document.getElementById("CinemaButton");
const usernamePopUp = document.getElementById("UsernamePopUp");

playButton5.addEventListener("click", () =>{
    window.open("Math_game.html", "_self")
})
playButton4.addEventListener("click", () =>{
    window.open("chess.html", "_self")
})
playButton3.addEventListener("click", () =>{
    window.open("Snake-Game-master/home.html", "_self")
})
playButton2.addEventListener("click", () =>{
    window.open("memory-game-master/index.html", "_self")
})
playButton1.addEventListener("click", () =>{
    window.open("JS-Flappy-Bird-master/index.html", "_self")
})
watchButton.addEventListener("click", () =>{
    window.open("Cinema.html", "_self")
})

if (!stored) {
    window.location.replace("Login.html");
} else {
const username = JSON.parse(stored);
icon.textContent = username[0].toUpperCase();
const logOutPopUp = document.getElementById("logOutPopUp");
const confirmLogOut = document.getElementById("confirmLogOut")

document.getElementById("LogOut").addEventListener("click", (e) => {
    e.stopPropagation();
    logOutPopUp.classList.toggle("show");
    usernamePopUp.textContent = username;
});
confirmLogOut.addEventListener("click",() => {
    localStorage.removeItem("username");
    window.location.replace("Login.html");
})
document.addEventListener("click", () => {
    logOutPopUp.classList.remove("show")
});
}
