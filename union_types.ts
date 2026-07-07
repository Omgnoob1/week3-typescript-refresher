function formatScore(score: number | string): string {
    if (typeof score === "number") {
        return 'Score: ${score}'
    }   else {
        return `Score: ${score} (converted from string)`
    }
}

interface Player {
    name: string;
    score: number;
    nickname: string | null
}

let players: Player[] = [
    {
    name: 'Calvin',
    score: 69,
    nickname: "The GOAT"},
    {
    name: 'Nick',
    score: 1,
    nickname: null
    }
]

for (const player of players) {
    const { name, nickname } = player
    if (typeof nickname === "string") {
        console.log(`${name} (aka ${nickname})`);
    } else {
        console.log(name)}

}