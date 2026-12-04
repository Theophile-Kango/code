const bubbleSort = arr => {
    let noSwap;
    for(let i = arr.length; i > 0; i--){
        noSwap = true;
        for(let j = 0; j < (i - 1); j++){
            if(arr[i] < arr[j]){
                [arr[i], arr[j]] = [arr[j], arr[i]];
                noSwap = false;
            } 
        }
        if(noSwap) break;
    }
    return arr;
}

console.log(bubbleSort([3,1,7,10,5,4,1]))