# Advent of Code – Day 03, Part 1

## Problem: Finding Squares

Find all squares whose four corners contain trees (`#`). In Part 1, squares must be aligned with the grid (no rotation).

## Approach

1. **Group tree coordinates by row:** Find the column positions of all trees in each row.

2. **Select two rows:** Use nested loops to select every possible pair of rows, treating them as the top and bottom rows.

3. **Select two columns:** For each row pair, select two tree positions from the top row.

4. **Calculate the bottom corners:** Use the same column positions to check whether trees exist in the bottom row.

5. **Validate squares:** If all four corners contain trees and the vertical and horizontal distances are equal, a valid square is found.

6. **Count the squares:** Increment the count for every valid square.

## Important Condition

For a square with corners:

- Top-left: `(r1, c1)`
- Top-right: `(r1, c2)`
- Bottom-left: `(r2, c1)`
- Bottom-right: `(r2, c2)`

The square condition is:

`r2 - r1 === c2 - c1`

All four corner positions must contain trees.

## Data Structures Used

| Data structure | Purpose |
|---|---|
| `Map<number, number[]>` | Store tree column positions grouped by row |
| `Set<number>` (if used) | Quickly check whether a row contains a tree at a particular column |

## Complexity

Let `R` be the number of rows, `C` the number of columns, and `T` the total number of trees.

- Time complexity: Depends on the nested row and column pair checks; worst case **O(T²)**.
- Space complexity: **O(T)** for storing tree coordinates.

## Key Learnings

- Grouping coordinates by row
- Generating unique pairs using nested loops
- Checking aligned positions in a grid
- Using equal horizontal and vertical distances to identify squares

**Core idea:** Select every possible pair of rows and every possible pair of tree columns, then check whether the four corresponding corners form a square.