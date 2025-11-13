## Implementation of Selection Sort algorithm in Javascript

## Overview

This document outlines the internal mechanics of the sorting function. The algorithm operates by dividing the array into a sorted and an unsorted section. In every iteration, it selects the smallest element from the unsorted portion and moves it to the end of the sorted portion.

## Algorithm Walkthrough

### 1. The Outer Loop (Pass-Throughs)

The function begins a loop that represents a distinct "pass-through" of the array. It uses the variable `i` to point to the current index being sorted.

```
for (let i = 0; i < array.length - 1; i += 1) {
```

- The loop runs up to the second-to-last value.

- It does not need to run for the final value, as the array will logically be fully sorted by the time the pointer reaches that index.

### 2. Tracking the Minimum

At the start of each pass-through, we initialize a variable to track the index containing the lowest value found so far. Initially, we assume the current index `i` holds the lowest value.

```
let lowestNumberIndex = i;
```

- Why the Index? We store the index rather than the value itself because we need to reference the position later to perform a swap (`array[lowestNumberIndex]`).

### 3. The Inner Loop (Scanning)

Inside the pass-through, we inspect the remaining values of the array (from `i + 1` to the end) to check for any value smaller than our current `lowestNumberIndex`.

```
for (let j = i + 1; j < array.length; j += 1) {
    if (array[j] < array[lowestNumberIndex]) {
        lowestNumberIndex = j;
    }
}
```

By the end of this inner loop, `lowestNumberIndex` will point to the absolute smallest number located in the unsorted portion of the array.

### 4. The Swap

Once the minimum value for the pass-through is identified, the algorithm determines if a move is necessary.

- Condition: If the `lowestNumberIndex` is not equal to `i`, it means the current value at `i` is not the smallest, and a smaller value exists elsewhere.

- Action: We swap the value at `i` with the value at `lowestNumberIndex`.


```
    if (lowestNumberIndex !== i) {
        [array[i], array[lowestNumberIndex]] = [array[lowestNumberIndex], array[i]];
    }
}
```

5. Completion

After all pass-throughs are complete, the array is sorted in ascending order and returned.

```
return array;
```