
import { readFileSync } from 'node:fs';

export function readInput(fileUrl: URL): string {
    return readFileSync(fileUrl, 'utf-8').trim();
}

export function readLines(fileUrl: URL): string[] {
    return readInput(fileUrl).split(/\r?\n/);
}

export function readNumbers(fileUrl: URL): number[] {
    return readLines(fileUrl).map(Number);
}
