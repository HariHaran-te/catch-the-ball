const ball = document.getElementById("ball");
const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");

let score = 0;

function moveBall() {
  const maxX = gameArea.clientWidth - ball.clientWidth;
  const maxY = gameArea.clientHeight - ball.clientHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  ball.style.left = randomX + "px";
  ball.style.top = randomY + "px";
}

ball.addEventListener("click", () => {
  score++;
  scoreDisplay.innerText = "Score: " + score;
  moveBall();
});

// Move ball every second
setInterval(moveBall, 1000);

moveBall();
