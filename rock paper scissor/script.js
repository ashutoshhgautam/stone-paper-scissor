
let userScore = 0;
let aiScore = 0;

function playGame(user) {

    let rn = Math.floor(Math.random() * 10);
    let aiChoose;

    if (rn >= 0 && rn <= 3) {
        aiChoose = "rock";
    }
    else if (rn >= 4 && rn <= 7) {
        aiChoose = "paper";
    }
    else {
        aiChoose = "scissor";
    }

    if (user === aiChoose) {
        document.getElementById("result").innerText = "It's a Draw!";
    }

    else if (
        (user === "rock" && aiChoose === "scissor") ||
        (user === "paper" && aiChoose === "rock") ||
        (user === "scissor" && aiChoose === "paper")
    ) {
        userScore++;
        document.getElementById("result").innerText =
            "You Won! AI chose " + aiChoose;
    }

    else {
        aiScore++;
        document.getElementById("result").innerText ="AI won" + aiChoose;
    }

    document.getElementById("userScore").innerText = userScore;
    document.getElementById("aiScore").innerText = aiScore;
}
