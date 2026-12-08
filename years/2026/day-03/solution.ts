
import { readLines } from "../../../utils/input.js";

type Coordinate = [number, number];

const inputData = readLines(
    new URL("./input.txt", import.meta.url)
);

// Step 1: Group tree columns by row
function getTreesByRow(input: string[]): number[][] {
    const treesByRow: number[][] = [];

    for (let row = 0; row < input.length; row++) {
        const currentRow = input[row];
        if (currentRow === undefined) {
            continue;
        }

        const treeColumns: number[] = [];
        for (let col = 0; col < currentRow.length; col++) {
            if (currentRow[col] === "#") {
                treeColumns.push(col);
            }
        }
        treesByRow.push(treeColumns);
    }
    
    return treesByRow;
}

// Step 2: Create a Set for faster coordinate lookup
function createCoordinateSet(treesByRow: number[][]): Set<string> {
    const coordinateSet = new Set<string>();

    for (let row = 0; row < treesByRow.length; row++) {
        for (const col of treesByRow[row] ?? []) {
            coordinateSet.add(`${row},${col}`);
        }
    }

    return coordinateSet;
}

// Step 3: Calculate the expected bottom corners
function calculateBottomCorners(
    topLeft: Coordinate,
    topRight: Coordinate
): [Coordinate, Coordinate] {
    const distance = topRight[1] - topLeft[1];

    const bottomLeft: Coordinate = [
        topLeft[0] + distance,
        topLeft[1]
    ];

    const bottomRight: Coordinate = [
        topRight[0] + distance,
        topRight[1]
    ];

    return [bottomLeft, bottomRight];
}

// Step 4: Check whether both bottom corners exist
function isValidSquare(
    topLeft: Coordinate,
    topRight: Coordinate,
    coordinateSet: Set<string>
): boolean {
    const [bottomLeft, bottomRight] = calculateBottomCorners(
        topLeft,
        topRight
    );

    const isBottomLeftExist = coordinateSet.has(
        `${bottomLeft[0]},${bottomLeft[1]}`
    );

    const isBottomRightExist = coordinateSet.has(
        `${bottomRight[0]},${bottomRight[1]}`
    );

    return isBottomLeftExist && isBottomRightExist;
}

// Step 5: Count all valid squares
function countSquares(
    treesByRow: number[][],
    coordinateSet: Set<string>
): number {
    let squareCount = 0;

    for (let row = 0; row < treesByRow.length; row++) {
        const rowTrees = treesByRow[row] ?? [];

        for (let i = 0; i < rowTrees.length; i++) {
            for (let j = i + 1; j < rowTrees.length; j++) {
                const leftCol = rowTrees[i];
                const rightCol = rowTrees[j];

                if (leftCol === undefined || rightCol === undefined) {
                    continue;
                }

                const topLeft: Coordinate = [row, leftCol];
                const topRight: Coordinate = [row, rightCol];

                if (isValidSquare(topLeft, topRight, coordinateSet)) {
                    squareCount++;
                }
            }
        }
    }

    return squareCount;
}

// Execute
const treesByRow = getTreesByRow(inputData);
const coordinateSet = createCoordinateSet(treesByRow);

const result = countSquares(treesByRow, coordinateSet);

console.log("Total squares:", result);
