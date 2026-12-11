const palindromes = function (word) {
    let keywords = 'abcdefghijklmnopqrstuvwxyz0123456789';

    let cleanString = word.toLowerCase().split("").filter(char => keywords.includes(char)).join("");

    let reverseString = cleanString.split("").reverse().join("");

    return reverseString === cleanString;
};

// Do not edit below this line
module.exports = palindromes;
