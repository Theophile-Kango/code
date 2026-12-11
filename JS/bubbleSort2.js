const bubbleSort = arr => {
    for(let i = 0; i < arr.length; i++){
        for(let j = i+1; j < arr.length; j++){
            if(arr[i] < arr[j]){
                [arr[i],arr[j]] = [arr[j],arr[i]]
            }
        }
    }
    return arr;
}

arr = [10,5,4,1,3,2,7,6,8,9]

console.log(bubbleSort(arr)) // [1,2,3,4,5,6,7,8,9,10]