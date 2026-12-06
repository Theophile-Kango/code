const anagram = strs => {
   const group = {};

   for(let i = 0; i < strs.length; i++){
      let word = strs[i];
      const obj = {};
      for(let j = 0; j < word.length; j++) {
        if(!(obj[word[j]])){
            obj[word[j]] = 1;
        }else{
            obj[word[j]] += 1;
        }
      }
      
      const key = Object.keys(obj)
                        .sort()
                        .map(s => s + obj[s])
                        .join('');

     if(!group[key]) group[key] = [];
     group[key].push(word);
   }

   return Object.values(group);

}

// ["eat","tea","tan","ate","nat","bat"] →[["eat","tea","ate"],["tan","nat"],["bat"]]

console.log(anagram(["eat","tea","tan","ate","nat","bat"]))