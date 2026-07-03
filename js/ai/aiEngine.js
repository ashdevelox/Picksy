import game from "../state.js";
import CONFIG from "../config.js";
import {
    randomChoice,
    opposite,
    lastChoice,
    recentHistory,
    hasEnoughHistory
} from "../helpers.js";

/* =========================
   STRATEGIES
========================= */

function repeat() {

    if (!hasEnoughHistory(1)) return randomChoice();

    return lastChoice();
}

function switchA() {

    if (!hasEnoughHistory(1)) return randomChoice();

    return opposite(lastChoice());
}

function frequency() {

    const history = recentHistory();

    let blue = 0;
    let red = 0;

    history.forEach(h => h === "blue" ? blue++ : red++);

    if (blue === red) return randomChoice();

    return blue > red ? "blue" : "red";
}

function streakBreak() {

    const history = game.playerHistory;
    const trigger = CONFIG.STREAK_TRIGGER;

    if (history.length < trigger) return randomChoice();

    const last = lastChoice();

    let streak = 1;

    for (let i = history.length - 2; i >= 0; i--) {
        if (history[i] === last) streak++;
        else break;
    }

    return streak >= trigger ? opposite(last) : randomChoice();
}

/* =========================
   AI CORE SELECTOR
========================= */

const strategies = {
    repeat,
    switch: switchA,
    frequency,
    streakBreak
};

function weightedPick(weights) {

    const entries = Object.entries(weights);

    let total = entries.reduce((s, [, w]) => s + w, 0);

    let r = Math.random() * total;

    for (const [name, weight] of entries) {
        r -= weight;
        if (r <= 0) return name;
    }

    return entries[0][0];
}

/* =========================
   MAIN EXPORT
========================= */

export function getAIPrediction() {

    const selectedStrategy = weightedPick(game.algorithmWeights);

    return strategies[selectedStrategy]();
}