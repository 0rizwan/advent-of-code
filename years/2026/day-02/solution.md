# Advent of Code – Day 02

## Problem: Navigating a Circular Colour Track

We are given six colours arranged in a circular order:

`r → o → y → g → b → v → r`

The starting position is **Red (`r`)**.

The goal is to calculate the total forward distance travelled while following the instructions.

---

# Part 1 – Follow the Given Instructions

## Approach

1. **Define the circular order:** Store the six colours in an array in their given order.

2. **Start at Red:** Set the current position to `r`.

3. **Process instructions:** Read each instruction in the given order.

4. **Calculate forward distance:** Find the current and target colour indices, then calculate the circular distance.

5. **Update position:** Move to the target colour and add the distance to the total.

6. **Get the answer:** Return the accumulated distance after processing all instructions.

## Important Formula

For six colours:

`distance = (targetIndex - currentIndex + 6) % 6`

The modulo operation handles circular movement when the target colour comes before the current colour in the array.

## Core Idea

Follow the instructions exactly in their given order. Calculate each forward movement and accumulate the total distance.

---

# Part 2 – Choose the Best Available Instruction

## Approach

Unlike Part 1, we are no longer required to follow a fixed instruction sequence.

We have a frequency map that tells us how many times each colour is available.

At every step, we choose the available colour that gives us the greatest immediate forward distance.

1. **Create a frequency map:** Store how many times each colour is available.

2. **Find the best instruction:** Check all colours and calculate their forward distance from the current position.

3. **Ignore unavailable colours:** Skip colours whose frequency is zero.

4. **Choose the maximum distance:** Select the available colour with the greatest forward distance.

5. **Update the state:**
   - Add the selected distance to the total.
   - Move the current position to the selected colour.
   - Decrease that colour's frequency by one.

6. **Repeat:** Continue until no instructions remain.

7. **Get the answer:** Return the accumulated distance.

## Important Logic

The best instruction is the available colour with the maximum forward distance from the current position.

The selection process returns both:

- `color`: The selected colour.
- `distance`: The distance required to reach that colour.

Returning both values avoids calculating the same distance again.

## Core Idea

Use a greedy approach: at every step, choose the available colour that gives the maximum immediate forward distance, update the current position and frequency map, and repeat.

---

# Part 1 vs Part 2

| Concept | Part 1 | Part 2 |
|---|---|---|
| Instruction order | Fixed | Dynamically selected |
| Selection | Follow given sequence | Choose maximum distance |
| Main data | Instruction sequence | Frequency map |
| Strategy | Sequential simulation | Greedy algorithm |
| Position update | After every instruction | After every selected instruction |
| Stopping condition | All instructions processed | No instructions remain |

## Data Structures Used

| Data structure | Purpose |
|---|---|
| `Color[]` | Maintain the circular order of colours |
| `Map` / frequency map | Track the number of available instructions for each colour |
| Variables | Track current position and total distance |

## Key Learnings

- Circular arrays and modulo (`%`) operations
- Finding positions using array indices
- Simulating movement on a circular track
- Frequency maps
- Greedy algorithm
- Selecting the maximum value from available choices
- Updating state after each selection

## Revision Checklist

- [ ] Can I calculate forward distance using modulo?
- [ ] Can I handle movement across the end of a circular array?
- [ ] Can I maintain the current position while simulating instructions?
- [ ] Can I use a frequency map to track available choices?
- [ ] Can I select the maximum-distance available option?
- [ ] Can I update the frequency map after every selection?

**Main takeaway:** Part 1 is about following a fixed sequence. Part 2 is about making the best available choice at every step using a greedy strategy.