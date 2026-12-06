import { readFileSync } from 'node:fs';

function readInput(): string {
    const fileUrl = new URL('./input.txt', import.meta.url);
    return readFileSync(fileUrl, 'utf-8').trim();
}

function solve(): void {
    const instructions = readInput();

    const colorPositions: Record<string, number> = {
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
        const targetPosition = colorPositions[instruction];
        const steps = (targetPosition - currentPosition + 6) % 6 || 6;
        totalDistance += steps;
        currentPosition = targetPosition;
    }

    console.log(totalDistance);
}

solve();
