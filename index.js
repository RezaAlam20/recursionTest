function fibs(index) {
  let arr = [];
  for (let i = 0; i < index; i++) {
    if (i == 0) {
      arr.push(i);
    } else if (i == 1) {
      arr.push(i);
    } else {
      arr.push(arr[i - 2] + arr[i - 1]);
    }
  }
  return arr;
}

function fibsRecs(index, arr = [0, 1]) {
  if (arr.length >= index) {
    return arr;
  } else if (arr.length < index) {
    let nextNum = arr[arr.length - 2] + arr[arr.length - 1];
    arr.push(nextNum);
    return (arr = fibsRecs(index, arr));
  }
}

console.log(fibsRecs(8));
