const anagram = strs => {
    const groups = {};

    for(let i = 0; i < strs.length; i++){
        let word = strs[i];
        let obj = {};

        for(let j = 0; j < word.length; j++){
           let objWord = obj[word[j]];
        
            if(!objWord){
                obj[word[j]] = 1;
            }else{
                obj[word[j]] +=1;
            }
            
        }

         const key = Object.keys(obj)
        .sort()
        .map(char => char + obj[char])
        .join('');

        if (!groups[key]) groups[key] = [];
        groups[key].push(word);
    }
   

        return Object.values(groups);
}

// ["eat","tea","tan","ate","nat","bat"] →[["eat","tea","ate"],["tan","nat"],["bat"]]

console.log(anagram(["eat","tea","tan","ate","nat","bat"]))