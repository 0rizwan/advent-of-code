# Advent of Code – Day 01

## Problem: Finding the Most and Least Frequent IDs

We are given a list of numbers, where each number represents an ID. We need to identify the three most frequent and three least frequent IDs.

## Part 1 – Three Most Frequent IDs

### Approach

1. Read the input file and convert each line into a number.
2. Create a frequency map to count how many times each ID appears.
3. Convert the frequency map entries into an array.
4. Sort the entries by frequency in descending order.
5. Select the first three IDs.
6. Multiply those three IDs to get the answer.

**Core idea:** Count occurrences, sort by frequency from highest to lowest, select the top three IDs, and multiply them.

## Part 2 – Three Least Frequent IDs

### Approach

1. Reuse the frequency map created from the input.
2. Convert its entries into an array.
3. Sort the entries by frequency in ascending order.
4. Select the first three IDs.
5. Multiply those three IDs to get the answer.

**Core idea:** Use the same frequency map, but sort from lowest to highest to find the three least frequent IDs.

## Part 1 vs Part 2

| Concept | Part 1 | Part 2 |
|---|---|---|
| Frequency counting | Same | Same |
| Sorting order | Descending | Ascending |
| Selection | First three | First three |
| Final operation | Multiplication | Multiplication |

## Data Structures Used

| Data structure | Purpose |
|---|---|
| `number[]` | Store input IDs |
| `Map<number, number>` | Store the frequency of each ID |
| Array of entries | Sort IDs based on frequency |

## Complexity

Let `N` be the total number of IDs and `K` be the number of unique IDs.

- Time complexity: **O(N + K log K)**
- Space complexity: **O(N + K)**

## Key Learnings

- Reading and processing file input
- Converting strings into numbers
- Frequency counting using `Map`
- Sorting map entries
- Selecting top and bottom elements
- Multiplying selected values

**Main takeaway:** Build the frequency map once and reuse it for both parts. The only difference is the sorting order.