let lengthOfLastWord = function(str) {
     str = str.trim().split(' ')

    return str[str.length-1].length
};

let s = "   fly me   to   the moon  "

console.log(lengthOfLastWord(s))