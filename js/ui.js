import game from "./state.js";

import {
    blueButton,
    redButton,
    predictionElement,
    resultElement,
    roundElement,
    playerWinsElement,
    aiWinsElement,
    streakElement
} from "./dom.js";

function lockButtons() {

    game.buttonsLocked = true;

    blueButton.disabled = true;
    redButton.disabled = true;

}

function unlockButtons() {

    game.buttonsLocked = false;

    blueButton.disabled = false;
    redButton.disabled = false;

}

function updateScoreboard() {

    roundElement.textContent = game.round;

    playerWinsElement.textContent = game.playerWins;

    aiWinsElement.textContent = game.aiWins;

    streakElement.textContent = game.streak;

}

function clearRoundUI() {

    predictionElement.textContent = "";
    predictionElement.className = "prediction";

    resultElement.textContent = "";
    resultElement.className = "result";

}

function showPrediction(prediction) {

    predictionElement.textContent =
        prediction.charAt(0).toUpperCase() +
        prediction.slice(1);

    predictionElement.className =
        `prediction prediction--${prediction}`;

}

function showResult(playerChoice, aiPrediction) {

    const aiWon = playerChoice === aiPrediction;

    if (aiWon) {

        game.aiWins++;
        game.streak = 0;

        resultElement.className =
            "result result--lose";

        resultElement.innerHTML = `
            AI WINS
            <span class="result-detail">
                You picked
                <span class="choice-color-${playerChoice}">
                    ${playerChoice.toUpperCase()}
                </span>
            </span>
        `;

    } else {

        game.playerWins++;
        game.streak++;

        resultElement.className =
            "result result--win";

        resultElement.innerHTML = `
            PLAYER WINS
            <span class="result-detail">
                You picked
                <span class="choice-color-${playerChoice}">
                    ${playerChoice.toUpperCase()}
                </span>
            </span>
        `;

    }

    updateScoreboard();

}

export {
    lockButtons,
    unlockButtons,
    updateScoreboard,
    clearRoundUI,
    showPrediction,
    showResult
};