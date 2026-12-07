let score = {
    wins: 0,
    ties: 0,
    losses: 0
};
let prevScore = JSON.parse(localStorage.getItem('score'));
if(prevScore)
    score = prevScore;
updateScore();

function playGame(playerMove)
{
    let sysMove = makeComputerMove();
    if (playerMove === sysMove)
    {
        score.ties++;
        document.querySelector('#js-result').innerHTML = 'Tie';
    }
    else if((playerMove === 'rock' && sysMove === 'scissors') ||
    (playerMove === 'paper' && sysMove === 'rock') ||
    (playerMove === 'scissors' && sysMove === 'paper'))
    {
        score.wins++;
        document.querySelector('#js-result').innerHTML = 'You Win!';
    }
    else
    {
        score.losses++;
        document.querySelector('#js-result').innerHTML = 'You Loose';
    }
    document.querySelector('#js-moves').innerHTML = `You : ${playerMove} --v/s-- ${sysMove} : Computer`;
    updateScore();
    localStorage.setItem('score', JSON.stringify(score));
}



// helper functions
function resetScore(){
    score = {
        wins: 0,
        ties: 0,
        losses: 0
    };
    updateScore();
    localStorage.removeItem('score');
}

function makeComputerMove()
{
    let n = Math.trunc(Math.random()*3 +1);
    let compMove = '';
    if(n === 1)
        compMove = 'rock';
    else if (n === 2)
        compMove = 'paper';
    else
        compMove = 'scissors';
    return compMove;
}

//updates scores

function updateScore(){
    document.querySelector('#js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}