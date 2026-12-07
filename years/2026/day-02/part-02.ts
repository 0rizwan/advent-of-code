
import { readFileSync } from 'node:fs';


function readInput(): string {
    const fileUrl = new URL('./input.txt', import.meta.url);
    return readFileSync(fileUrl, 'utf-8').trim();
}

type Color = "r" | "o" | "y" | "g" | "b" | "v";
const colorPositions: Record<Color, number> = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5
};

function getBestInstruction(
    currentPosition: number,
    frequency: Map<Color, number>
): { color: Color; distance: number } | null {

    let maxDistance = 0;
    let bestInstruction: Color | null = null;

    for (const [color, count] of frequency) {
        if (count > 0) {
            const targetPosition = colorPositions[color];
            const distance = (targetPosition - currentPosition + 6) % 6 || 6;

            if (distance > maxDistance) {
                maxDistance = distance;
                bestInstruction = color;
            }
        }
    }

    if (bestInstruction === null) return null;

    return {
        color: bestInstruction,
        distance: maxDistance
    };
}

function solve(): void {
    const instructions = readInput();
    const frequency = new Map<Color, number>();

    for (const instruction of instructions) {
        const color = instruction as Color;

        frequency.set(
            color,
            (frequency.get(color) ?? 0) + 1
        );
    }

    let currentPosition = 0;
    let totalDistance = 0;
    let remaining = instructions.length;

    while (remaining > 0) {
        const best = getBestInstruction(
            currentPosition,
            frequency
        );

        if (best === null) break;

        totalDistance += best.distance;
        currentPosition = colorPositions[best.color];

        frequency.set(
            best.color,
            frequency.get(best.color)! - 1
        );

        remaining--;
    }

    console.log("Part 2:", totalDistance);
}

solve();
