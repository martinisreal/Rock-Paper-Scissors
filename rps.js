function RPS() {

    function getAiMove() {
        const randomNumber = Math.random();

        if (randomNumber >= 0 && randomNumber <= 0.3) {
            return '✊';
        } else if (randomNumber >= 0.3 && randomNumber <= 0.7) {
            return '🖐️';
        } else if (randomNumber >= 0.7 && randomNumber <= 1) {
            return '✌️';
        }
    }

    let scorePlayer = 0;
    let scoreAi = 0;
    const playerScore = document.getElementById('player');
    const aiScore = document.getElementById('computer');
    const rock = document.getElementById('rock');
    const paper = document.getElementById('paper');
    const scissors = document.getElementById('scissors');
    let result = document.querySelector('p');

    rock.addEventListener('click', function () {
        const aiMove = getAiMove();
        if (aiMove === '✊') {
            result.textContent = `you picked ✊ Computer picked ${aiMove} Tie`;
        } else if (aiMove === '🖐️') {
            result.textContent = `you picked ✊ Computer picked ${aiMove} You lose`;
            scoreAi += 1;
            aiScore.textContent = `Computer: ${scoreAi}`;
        } else if (aiMove === '✌️') {
            result.textContent = `you picked ✊ Computer picked ${aiMove} You win`;
            scorePlayer += 1;
            playerScore.textContent = `Player: ${scorePlayer}`;
        }
    })

    paper.addEventListener('click', function () {
        const aiMove = getAiMove();
        if (aiMove === '✊') {
            result.textContent = `you picked 🖐️ Computer picked ${aiMove} You win`;
            scorePlayer += 1;
            playerScore.textContent = `Player: ${scorePlayer}`;
        } else if (aiMove === '🖐️') {
            result.textContent = `you picked 🖐️ Computer picked ${aiMove} Tie`;
        } else if (aiMove === '✌️') {
            result.textContent = `you picked 🖐️ Computer picked ${aiMove} You lose`;
            scoreAi += 1;
            aiScore.textContent = `Computer: ${scoreAi}`;
        }
    })

    scissors.addEventListener('click', function () {
        const aiMove = getAiMove();
        if (aiMove === '✊') {
            result.textContent = `you picked ✌️ Computer picked ${aiMove} You lose`;
            scoreAi += 1;
            aiScore.textContent = `Computer: ${scoreAi}`;
        } else if (aiMove === '🖐️') {
            result.textContent = `you picked ✌️ Computer picked ${aiMove} You win`;
            scorePlayer += 1;
            playerScore.textContent = `Player: ${scorePlayer}`;
        } else if (aiMove === '✌️') {
            result.textContent = `you picked ✌️ Computer picked ${aiMove} Tie`;
        }
    })

}

RPS();
