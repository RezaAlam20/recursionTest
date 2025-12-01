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

function mergeSort(array) {
  if (array.length <= 1) {
    return array;
  }
  let i = 0;
  let j = array.length - 1;
  let mid = Math.floor((i + j) / 2);
  let leftArr = [];
  let rightArr = [];
  let leftMerged;
  let rightMerged;
  for (let k = i; k <= mid; k++) {
    leftArr.push(array[k]);
  }
  for (let m = mid + 1; m <= j; m++) {
    rightArr.push(array[m]);
  }
  leftMerged = mergeSort(leftArr);
  rightMerged = mergeSort(rightArr);
  return merge(leftMerged, rightMerged);
}
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
