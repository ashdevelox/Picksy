import game from "./state.js";
import CONFIG from "./config.js";

function randomChoice() {

    return Math.random() < 0.5
        ? "blue"
        : "red";

}

function opposite(choice) {

    return choice === "blue"
        ? "red"
        : "blue";

}

function lastChoice() {

    return game.playerHistory.at(-1);

}

function recentHistory() {

    return game.playerHistory.slice(
        -CONFIG.HISTORY_WINDOW
    );

}

function hasEnoughHistory(count) {

    return game.playerHistory.length >= count;

}

function randomBetween(min, max) {

    return Math.floor(

        Math.random() * (max - min + 1)

    ) + min;

}

export {
    randomChoice,
    opposite,
    lastChoice,
    recentHistory,
    hasEnoughHistory,
    randomBetween
};