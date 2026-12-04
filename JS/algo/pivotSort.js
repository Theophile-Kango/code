const pivot = (arr, start=0, end=arr.length+1) => {
    let pivot = arr[start];
    let swapIdx = start;

    function swap(array, i, j) {
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }

    for(let i = start + 1; i < arr.length; i++){
        if(pivot > arr[i]) {
            swapIdx++;
            swap(arr, swapIdx, i);
        }
    }
}

console.log(pivot([4,8,2,1,5,7,6,3]))

