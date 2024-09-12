function selectionSort(array) {
  for (let i = 0; i < array.length - 1; i += 1) {
    let lowestNumberIndex = i

    for (let j = i + 1; j < array.length; j += 1) {
      if (array[j] < array[lowestNumberIndex]) {
        lowestNumberIndex = j
      }
    }

    if (lowestNumberIndex !== i) {
      ;[array[i], array[lowestNumberIndex]] = [
        array[lowestNumberIndex],
        array[i],
      ]
    }
  }

  return array
}
export default selectionSort
