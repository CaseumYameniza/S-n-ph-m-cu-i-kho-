// Game Constants & Variables
let inputDir = {x: 0, y: 0}; 
const foodSound = new Audio('music/food.mp3');
const gameOverSound = new Audio('music/gameover.mp3');
const moveSound = new Audio('music/move.mp3');
const musicSound = new Audio('music/music.mp3');
const MIN_SCALE = 0.4;
let speed = 15;
let score = 0;
let lastPaintTime = 0;
let snakeArr = [
    {x: 13, y: 13}
];
let nextDir = {x: 0, y: 0};

food = {x: 6, y: 7};

// Game Functions
function main(ctime) {
    window.requestAnimationFrame(main);
    // console.log(ctime)
    if((ctime - lastPaintTime)/1000 < 1/speed){
        return;
    }
    lastPaintTime = ctime;
    gameEngine();
}

function isCollide(snake) {
    // If you bump into yourself 
    for (let i = 1; i < snakeArr.length; i++) {
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){
            return true;
        }
    }
    // If you bump into the wall
    if(snake[0].x > 18 || snake[0].x <1 || snake[0].y > 18 || snake[0].y <1){
        return true;
    }
        
    return false;
}

function gameEngine(){

    // If you have eaten the food, increment the score and regenerate the food
    if(snakeArr[0].y === food.y && snakeArr[0].x ===food.x){
        foodSound.play();
        score += 1;
        if(score>hiscoreval){
            hiscoreval = score;
            localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
            hiscoreBox.innerHTML = "HiScore: " + hiscoreval;
        }
        scoreBox.innerHTML = "Score: " + score;
        snakeArr.unshift({...snakeArr[0]});
        let a = 2;
        let b = 16;
        food = {x: Math.round(a + (b-a)* Math.random()), y: Math.round(a + (b-a)* Math.random())}
    }

    // Di chuyển
    inputDir = {...nextDir};
    for (let i = snakeArr.length - 2; i >= 0; i--) {
        snakeArr[i+1] = {...snakeArr[i]};
    }
    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;

    // Kiểm tra va chạm SAU khi di chuyển
    if(isCollide(snakeArr)){
        document.documentElement.style.overflow = "";
        gameOverSound.play();
        musicSound.pause();
        inputDir = {x: 0, y: 0};
        nextDir = {x: 0, y: 0};
        alert("Game Over. Press any key to play again!");
        snakeArr = [{x: 13, y: 15}];
        musicSound.play();
        score = 0;
        scoreBox.innerHTML = "Score: 0";
    }

    // Part 2: Display the snake and Food
    // Display the snake
    board.innerHTML = "";
    snakeArr.forEach((e, index)=>{
        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if(index === 0){
            snakeElement.classList.add('head');
        }
        else{
            snakeElement.classList.add('snake');
            const t = index / (snakeArr.length - 1);
            const scale = 1 - t * (1 - MIN_SCALE);
            snakeElement.style.transform = `scale(${scale})`;
        }
        board.appendChild(snakeElement);
    });
    // Display the food
    foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food')
    board.appendChild(foodElement);


}

musicSound.play();
let hiscore = localStorage.getItem("hiscore");
if(hiscore === null){
    hiscoreval = 0;
    localStorage.setItem("hiscore", JSON.stringify(hiscoreval))
}
else{
    hiscoreval = JSON.parse(hiscore);
    hiscoreBox.innerHTML = "HiScore: " + hiscore;
}

window.requestAnimationFrame(main);
const DIRS = {up: [0,-1], down: [0,1], left: [-1,0], right: [1,0]};

function setDirection(name){
    const [x, y] = DIRS[name];
    // không cho quay ngược lại hướng đang đi
    if(snakeArr.length > 1 && x === -inputDir.x && y === -inputDir.y) return;
    nextDir = {x, y};
    moveSound.play();
}

window.addEventListener('keydown', e => {
    if(!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.style.overflow = "hidden";
    setDirection(e.key.slice(5).toLowerCase());
});

document.querySelectorAll('.SnakeButton').forEach(btn => {
    btn.addEventListener('click', () => setDirection(btn.dataset.dir));
});