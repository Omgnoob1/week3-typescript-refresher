"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function formatScore(score) {
    if (typeof score === "number") {
        return 'Score: ${score}';
    }
    else {
        return `Score: ${score} (converted from string)`;
    }
}
let players = [
    {
        name: 'Calvin',
        score: 69,
        nickname: "The GOAT"
    },
    {
        name: 'Nick',
        score: 1,
        nickname: null
    }
];
for (const player of players) {
    const { name, nickname } = player;
    if (typeof nickname === "string") {
        console.log(`${name} (aka ${nickname})`);
    }
    else {
        console.log(name);
    }
}
//# sourceMappingURL=union_types.js.map