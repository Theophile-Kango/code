const countUniq = arr => {
    if(arr.length === 0) return 0;
    let i = 0;
    for(let j = 1; j < arr.length; j++){
        if(arr[i] !== arr[j]){
            i++;
            arr[i] = arr[j];
        }
    }
    return i + 1;
}

console.log(countUniq([1,1,1,2,4,5,3,2,3])); // 1,2,3,4,5 => 5