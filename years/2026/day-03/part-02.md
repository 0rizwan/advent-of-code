# Advent of Code – Day 03, Part 2

## Problem: Finding Rotated Squares

Find all unique squares whose four corners contain trees (`#`). Squares can have any rotation.

## Approach

1. **Extract coordinates:** Convert every tree position into a `[row, column]` coordinate and store them in an array.

2. **Generate pairs:** Use nested loops to generate every possible pair of trees. Start the inner loop at `i + 1` to avoid duplicate pairs.

3. **Calculate remaining corners:**
   - Treat the selected pair as one edge of a potential square.
   - Calculate the difference between their coordinates (`dx`, `dy`).
   - Rotate the vector 90° clockwise and anticlockwise.
   - Calculate the other two corners for both rotations.

4. **Validate squares:** Create a `Set` of all tree coordinates for fast lookup. Check whether both calculated corners contain trees.

5. **Avoid duplicates:** Sort the four corners of every valid square and create a unique string key. Store it in another `Set`.

6. **Get the answer:** Return the size of the square Set.

## Important Formulas

For points A and B:

```text
dx = B.row - A.row
dy = B.col - A.col
```

Rotate the vector:

```text
Clockwise:     [dy, -dx]
Anticlockwise: [-dy, dx]
```

Add the rotated vector to both original points to calculate the remaining corners.

## Data Structures Used

| Data structure | Purpose |
|---|---|
| `Coordinate[]` | Store all tree positions |
| `Set<string>` | Check whether a tree exists at a coordinate |
| `Set<string>` | Store unique squares and prevent duplicate counting |

## Complexity

Let `T` be the total number of trees.

- Time complexity: **O(R × C + T²)**
- Space complexity: **O(T + S)**, where S is the number of unique squares.

## Key Learnings

- Coordinate representation
- Generating unique pairs using nested loops
- Vector mathematics and 90° rotation
- Coordinate transformation
- Efficient lookup using Sets
- Duplicate elimination using canonical keys

**Core idea:** Pick every possible pair of trees as a potential square edge, calculate both possible rotations, validate the remaining corners, and count only unique squares.