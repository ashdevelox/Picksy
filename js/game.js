import game from "./state.js";
import CONFIG from "./config.js";

import {
    randomChoice,
    opposite,
    lastChoice,
    recentHistory,
    hasEnoughHistory
} from "./helpers.js";

import {
    lockButtons,
    unlockButtons,
    updateScoreboard,
    clearRoundUI,
    showPrediction,
    showResult
} from "./ui.js";

/* ==========================================================
   AI PREDICTION (kept here for now — AI module later)
   ========================================================== */

import { getAIPrediction } from "./ai/aiEngine.js";

/* ==========================================================
   ROUND CORE
   ========================================================== */

function playRound(playerChoice) {

    if (game.buttonsLocked) return;

    lockButtons();

    game.round++;
    game.playerHistory.push(playerChoice);

    const aiPrediction = getAIPrediction();

    setTimeout(() => {

        showPrediction(aiPrediction);

        showResult(playerChoice, aiPrediction);

    }, 350);

    setTimeout(() => {

        resetRound();

    }, CONFIG.RESET_DELAY);

}

/* ==========================================================
   RESET ROUND
   ========================================================== */

function resetRound() {

    clearRoundUI();

    unlockButtons();

}

/* ==========================================================
   HISTORY
   ========================================================== */

function trimHistory() {

    const MAX_HISTORY = 100;

    if (game.playerHistory.length > MAX_HISTORY) {
        game.playerHistory =
            game.playerHistory.slice(-MAX_HISTORY);
    }
}

/* ==========================================================
   INIT GAME
   ========================================================== */

function initializeGame() {

    game.round = 0;
    game.playerWins = 0;
    game.aiWins = 0;
    game.streak = 0;
    game.playerHistory = [];

    game.activeAlgorithm = null;
    game.algorithmRoundsLeft = 0;

    game.algorithmWeights = {
        repeat: 1,
        switch: 1,
        frequency: 1,
        streakBreak: 1
    };

    updateScoreboard();
    clearRoundUI();
    unlockButtons();
}

/* ==========================================================
   EVENTS
   ========================================================== */

function attachEvents() {

    document.getElementById("choice-blue")
        .addEventListener("click", () => playRound("blue"));

    document.getElementById("choice-red")
        .addEventListener("click", () => playRound("red"));
}

/* ==========================================================
   EXPORT
   ========================================================== */

export {
    initializeGame,
    attachEvents,
    playRound,
    resetRound,
    trimHistory
};