
import { readFileSync } from 'node:fs';

function readInput(): number[] {
    const fileUrl = new URL('./input.txt', import.meta.url);
    const data = readFileSync(fileUrl, 'utf-8');

    return data.trim().split(/\r?\n/).map(Number);
}

function getNumberFrequency(numbers: number[]): Map<number, number> {
    const frequency = new Map<number, number>();

    for (const number of numbers) {
        frequency.set(number, (frequency.get(number) ?? 0) + 1);
    }

    return frequency;
}

function getTopThree(
    frequency: Map<number, number>,
    order: 'most' | 'least'
): [number, number][] {
    return [...frequency.entries()]
        .sort((a, b) =>
            order === 'most' ? b[1] - a[1] : a[1] - b[1]
        )
        .slice(0, 3);
}

function multiplyNumbers(entries: [number, number][]): number {
    return entries.reduce((product, entry) => product * entry[0], 1);
}

function solve(): void {
    const numbers = readInput();
    const frequency = getNumberFrequency(numbers);

    const mostFrequent = getTopThree(frequency, 'most');
    const leastFrequent = getTopThree(frequency, 'least');

    console.log('Most frequent:', mostFrequent);
    console.log('Least frequent:', leastFrequent);

    console.log('Most frequent product:', multiplyNumbers(mostFrequent));
    console.log('Least frequent product:', multiplyNumbers(leastFrequent));
}

solve();
