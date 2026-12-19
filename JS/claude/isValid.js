const isValid = s => {
    if(s.length % 2 !== 0) return false;

    const pairs = {")":"(", "]":"[","}":"{"}
    const stack = [];

    for(let i = 0; i < s.length; i++){
        const chr = s[i];
        if(pairs[chr] === undefined){
            stack.push(chr);
        }else if(stack.pop() !== pairs[chr]){
            return false;
        }
    }

    return stack.length === 0;
}

console.log(isValid("{[()]}")) // true
console.log(isValid("(]")) // false