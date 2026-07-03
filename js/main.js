import { initializeGame, attachEvents } from "./game.js";
import { updateScoreboard, clearRoundUI, unlockButtons } from "./ui.js";

/* ==========================================================
   START GAME
   ========================================================== */

function startGame() {

    initializeGame();

    attachEvents();

    updateScoreboard();

    clearRoundUI();

    unlockButtons();

}

/* ==========================================================
   BOOT
   ========================================================== */

startGame();