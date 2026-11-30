const linearSearch = (arr, value) => {
    for(let i = 0; i < arr.length; i++){
        let currentVal = arr[i];
        if(currentVal === value) return i;
    }
    return -1;
}

console.log(linearSearch([1,2,3,4,5], 3))