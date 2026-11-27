const charCount = s => {
    const result = {};
    for(let i = 0; i < s.length; i++){
        const c = s[i].toLowerCase();
        if(/[a-z0-9]/.test(c)){
           result[c] = ++result[c] || 1
        }
        
    }
    return result;
}

console.log(charCount("Ttheoo575.  "))