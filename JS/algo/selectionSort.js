const selectionSort = arr => {
    for(let i = 0; i < arr.length; i++){
        let lowest = i;
        for(let j = (i + 1); j < arr.length; j++) {
            if(arr[i] < arr[lowest]) lowest = j;
        }

        [arr[i], arr[lowest]] = [[arr[lowest], arr[i]]]
    }
}

console.log(bubbleSort([3,1,7,10,5,4,1]));