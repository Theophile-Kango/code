const topKFrequent = (nums, k) => {
    const obj = {};

    for(let i = 0; i < nums.length; i++){
        let val = nums[i];
        if(!obj[val]){
            obj[val] = 1;
        }else{
            obj[val] += 1;
        }
    }

    const topKeys = Object.keys(obj)
                          .sort((a,b) => obj[b] - obj[a])
                          .slice(0, k)
                          .map(Number);


    return topKeys;

}

// console.log(topKFrequent([1,1,1,2,2,3], 2)) // → [1,2]
// topKFrequent([1], 1)                  // → [1]
// console.log(topKFrequent([4, 4, 5, 5, 5, 6], 1))   // → [5]
console.log(topKFrequent([7, 7, 8, 8, 8, 9], 2))   // → [8, 7]