const bubbleSort = (arr) => {
    for(let i = 0; i < arr.length; i++){
            for(let j = i+1; j < arr.length; j++){
                if(arr[i] > arr[j]){
                    [arr[i], arr[j]] = [arr[j], arr[i]]
                }
            }
    }
   return arr;
}

const arr = [0,9,1,2,3,5,6,7,8,4];
console.log(bubbleSort(arr));