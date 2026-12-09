import { readLines } from "../../../utils/input.js";

const inputData = readLines(
    new URL("./input.txt", import.meta.url)
);

type Coordinate = [number, number];

// Step 1: Extract all tree coordinates
function getTreeCoordinates(input: string[]): Coordinate[] {
    const treeCoordinates: Coordinate[] = [];

    for (let row = 0; row < input.length; row++) {
        const currentRow = input[row];

        if (currentRow === undefined) continue;

        for (let col = 0; col < currentRow.length; col++) {
            if (currentRow[col] === "#") {
                treeCoordinates.push([row, col]);
            }
        }
    }

    return treeCoordinates;
}

// Step 2: Generate the two remaining corners for both rotations
function getSquareCorners(
    A: Coordinate,
    B: Coordinate
): Coordinate[][] {
    const dx = B[0] - A[0];
    const dy = B[1] - A[1];

    const clockwise: Coordinate = [dy, -dx];
    const antiClockwise: Coordinate = [-dy, dx];

    const C: Coordinate = [
        B[0] + clockwise[0],
        B[1] + clockwise[1]
    ];

    const D: Coordinate = [
        A[0] + clockwise[0],
        A[1] + clockwise[1]
    ];

    const antiC: Coordinate = [
        B[0] + antiClockwise[0],
        B[1] + antiClockwise[1]
    ];

    const antiD: Coordinate = [
        A[0] + antiClockwise[0],
        A[1] + antiClockwise[1]
    ];

    return [
        [C, D],
        [antiC, antiD]
    ];
}

// Step 3: Count all unique squares
function countSquares(treeCoordinates: Coordinate[]): number {
    const coordinateSet = new Set(
        treeCoordinates.map(([row, col]) => `${row},${col}`)
    );
    const squareSet = new Set<string>();

    for (let i = 0; i < treeCoordinates.length; i++) {
        const A = treeCoordinates[i];

        if (A === undefined) continue;

        for (let j = i + 1; j < treeCoordinates.length; j++) {
            const B = treeCoordinates[j];

            if (B === undefined) continue;

            // Calculate both possible rotations
            const possibleCorners = getSquareCorners(A, B);

            for (const remainingCorners of possibleCorners) {
                const [C, D] = remainingCorners;

                if (C === undefined || D === undefined) continue;

                // Check whether both remaining corners contain trees
                if (
                    !coordinateSet.has(`${C[0]},${C[1]}`) ||
                    !coordinateSet.has(`${D[0]},${D[1]}`)
                ) {
                    // Store all four corners as a unique square
                    const corners = [A, B, C, D].sort((a, b) => {
                        return a[0] - b[0] || a[1] - b[1];
                    });
                    squareSet.add(corners.join("|"));
                }
            }
        }
    }

    return squareSet.size;
}

// Run Part 2
const treeCoordinates = getTreeCoordinates(inputData);

const answer = countSquares(treeCoordinates);

console.log("Part 2:", answer);
