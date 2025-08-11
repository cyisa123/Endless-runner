let score = 0;
const scoreDisplay = document.getElementById('scoreDisplay');
const runner = document.getElementById('runner');
const obstacle = document.getElementById('obstacle');
let isJumping = false;

function updateScore() {
  score++;
  scoreDisplay.innerText = `Score: ${score}`;
}

setInterval(updateScore, 100);

function detectCollision() {
  const runnerRect = runner.getBoundingClientRect();
  const obstacleRect = obstacle.getBoundingClientRect();

  if (
    runnerRect.x < obstacleRect.x + obstacleRect.width &&
    runnerRect.x + runnerRect.width > obstacleRect.x &&
    runnerRect.y < obstacleRect.y + obstacleRect.height &&
    runnerRect.y + runnerRect.height > obstacleRect.y
  ) {
    alert('Game Over! Your score: ' + score);
    window.location.reload(); 
  }
}

function jump() {
  if (isJumping) return; 
  isJumping = true;

  let jumpHeight = 150; 
  let jumpSpeed = 10; 
  let position = 0;

  const jumpInterval = setInterval(() => {
    position += jumpSpeed;
    runner.style.bottom = `${position}px`;

    if (position >= jumpHeight) {
      clearInterval(jumpInterval);

      const fallInterval = setInterval(() => {
        position -= jumpSpeed;
        runner.style.bottom = `${position}px`;

        if (position <= 0) {
          clearInterval(fallInterval);
          runner.style.bottom = '0px';
          isJumping = false;
        }
      }, 20);
    }
  }, 20);
}

document.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    jump();
  }
});

function gameLoop() {
  detectCollision();
  requestAnimationFrame(gameLoop); 
}

gameLoop();