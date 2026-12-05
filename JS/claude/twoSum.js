const twoSum = (nums, target) => {
    // Naive solution
    
    // for(let i = 0; i < num.length; i++) {
    //     for(let j = i + 1; j < num.length; j++){
    //         if(num[i] + num[j] === target){
    //             return [i,j]
    //         }
    //     }
    // }
    const seen = new Map();
    for(let i = 0; i < nums.length; i++){
        const need = target - nums[i];
        if(seen.has(need)) return [seen.get(need), i];
        seen.set(nums[i], i)
    }
    return [];
}

console.log(twoSum([2,7,11,15], 9))

// twoSum([2,7,11,15], 9) -> [0,1]