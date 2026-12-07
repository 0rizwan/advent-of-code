import { readFileSync } from 'node:fs';

function readInput(): string {
    const fileUrl = new URL('./input.txt', import.meta.url);
    return readFileSync(fileUrl, 'utf-8').trim();
}

function solve(): void {
    const instructions = readInput();
    type Color = "r" | "o" | "y" | "g" | "b" | "v";
    const colorPositions: Record<Color, number> = {
        r: 0,
        o: 1,
        y: 2,
        g: 3,
        b: 4,
        v: 5
    };

    let currentPosition = 0;
    let totalDistance = 0;

    for (const instruction of instructions) {
        const targetPosition = colorPositions[instruction as Color];
        const steps = (targetPosition - currentPosition + 6) % 6 || 6;
        totalDistance += steps;
        currentPosition = targetPosition;
    }

    console.log("Part 1:", totalDistance);
}

solve();
