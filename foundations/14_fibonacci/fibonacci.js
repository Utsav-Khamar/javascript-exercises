const fibonacci = function (number) {
    if (typeof number === 'String') {
        number = +number;
    }
    if (number < 0) {
        return 'OOPS';
    }
    let answer = [];
    for (i = 0; i <= number; i++) {
        if (i < 2) {
            answer.push(i);
        } else {
            answer.push(answer[i - 1] + answer[i - 2]);
        }
    }
    console.log(answer);
    return answer[number];
};

// Do not edit below this line
module.exports = fibonacci;
