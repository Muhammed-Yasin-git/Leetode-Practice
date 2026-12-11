let isPalindrome = function(str) {
    str = str.replace(/[^a-zA-Z0-9]/g, '')


    let reversed = ''
    
    for(let i = str.length-1 ; i >= 0 ; i--){
        reversed += str[i]
    }

    return reversed.toLowerCase() == str.toLowerCase()
};

let s = "A man, a plan, a canal: Panama"

// isPalindrome(s)
console.log(isPalindrome(s))