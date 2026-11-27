// const validAnagram = (s1,s2) => {
//     const objectS1 = {};
//     const objectS2 = {};

//     if(s1.length !== s2.length) return false;

//     for(let i = 0; i < s1.length; i++){
//         const s = s1[i];
//         objectS1[s] = ++objectS1[s] || 1;
//     }

//     for(let i = 0; i < s2.length; i++){
//         const s = s2[i];
//         objectS2[s] = ++objectS2[s] || 1;
//     }
    
//     for(let c in objectS1){
//         if(objectS1[c] !== objectS2[c]){
//             return false;
//         }
//     }

//     return true;
// }

const validAnagram = (s1,s2) => {
    const objectS1 = {};

    if(s1.length !== s2.length) return false;

    for(let i = 0; i < s1.length; i++){
        const s = s1[i];
        objectS1[s] = ++objectS1[s] || 1;
    }

    for(let i = 0; i < s2.length; i++){
        const s = s2[i];
        if(!objectS1[s]){
            return false;
        }else{
            objectS1[s] -= 1;
        }
    }

    return true;
}

console.log(validAnagram("", "")); // true
console.log(validAnagram("aaz", "zza")); // false
console.log(validAnagram("anagram", "nagaram")); // true
console.log(validAnagram("rat", "car")); // false
console.log(validAnagram("awesome", "awesom")); // false
console.log(validAnagram("qwerty", "qeywrt")); // true
console.log(validAnagram("texttwisttime", "timetwisttext")); // true
