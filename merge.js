function merge(arr1, arr2) {
  let i = 0;
  let j = 0;
  let k = 0;
  let merged = [];
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged[k++] = arr1[i++];
    } else {
      merged[k++] = arr2[j++];
    }
  }
  for (; i < arr1.length; i++) {
    merged[k++] = arr1[i];
  }
  for (; j < arr2.length; j++) {
    merged[k++] = arr2[j];
  }
  return merged;
}

let test = merge([1, 2, 4], [5, 7, 9]);
console.log(test);

function mergeSort(arr1, arr2) {}
