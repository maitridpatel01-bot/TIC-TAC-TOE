let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset-button");
let newbutton = document.querySelector("#new-button");
let msgcontainer = document.querySelector("#msg-container");
let msg = document.querySelector("#msg");

let playerO;
let playerX;

let turnO = true; // player O starts

function getPlayerNames() {
    playerO = prompt("Enter Player O Name:") || "Player O";
    playerX = prompt("Enter Player X Name:") || "Player X";

    document.getElementById("player-o-name").innerText =
        `⭕ ${playerO}`;

    document.getElementById("player-x-name").innerText =
        `❌ ${playerX}`;
}

// Ask names when page loads
getPlayerNames();

const winningpatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame = () => {
    turnO = true;
    enableboxes();
    msgcontainer.classList.add("hide");

    getPlayerNames(); // Ask names again
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        checkwinner();
    });
});

const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    let winnerName;

    if (winner === "O") {
        winnerName = playerO;
    } else {
        winnerName = playerX;
    }

    msg.innerText =
        `🎉 Congratulations ${winnerName}! You won the game 🏆`;

    msgcontainer.classList.remove("hide");
    disableboxes();

    const showTie = () => {

    msg.innerText = "🤝 It's a Tie! Play Again.";

    msgcontainer.classList.remove("hide");

    disableboxes();
};

};

const checkwinner = () => {

    let winnerFound = false;

    for (let pattern of winningpatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" &&
            pos2val !== "" &&
            pos3val !== "") {

            if (pos1val === pos2val &&
                pos2val === pos3val) {

                winnerFound = true;
                showWinner(pos1val);
                return;
            }
        }
    }

    // Check for Tie
    let filledBoxes = 0;

    boxes.forEach((box) => {
        if (box.innerText !== "") {
            filledBoxes++;
        }
    });

    if (filledBoxes === 9 && !winnerFound) {
        showTie();
    }
};

const showTie = () => {

    msg.innerHTML = `
        🤝 <br>
        <strong>It's a Tie!</strong><br>
        Both players played really well. 🎉<br>
        Click <b>New Game</b> to play again.
    `;

    msgcontainer.classList.remove("hide");
    disableboxes();
};

newbutton.addEventListener("click", resetGame);
resetbutton.addEventListener("click", resetGame);