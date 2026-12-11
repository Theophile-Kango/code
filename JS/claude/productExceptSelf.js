const productExceptSelf = nums => {
    const length = nums.length;
    const res = new Array(length).fill(1);
    let left = 1;
    let right = 1;
    for(let i = 0; i < length; i++){
        res[i] = left;
        left *= nums[i];
    }

    for(let i = length - 1; i >= 0; i--) {
        res[i] *= right;
        right *= nums[i];
    }

    return res;
}

//console.log(productExceptSelf([1,2,3,4])) // [24,12,8,6]

console.log(productExceptSelf([1,2,3,4]))