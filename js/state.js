const game = {

    round: 0,

    playerWins: 0,

    aiWins: 0,

    streak: 0,

    buttonsLocked: false,

    playerHistory: [],

    algorithmWeights: {
        repeat: 1,
        switch: 1,
        frequency: 1,
        streakBreak: 1
    },

    activeAlgorithm: null,

    algorithmRoundsLeft: 0

};

export default game;