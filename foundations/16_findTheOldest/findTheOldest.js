const findTheOldest = function (objects) {
    let currentAge = 0;
    let object = null
    // console.log(objects);

    for (let obj of objects) {
        if (!obj['yearOfDeath']) {
            age = 2026 - obj['yearOfBirth'];
        }
        else {
            age = obj['yearOfDeath'] - obj['yearOfBirth'];
        }

        if (currentAge < age) {
            currentAge = age;
            object = obj;
        }
    }
    console.log(object['name']);
    return object;

};

// Do not edit below this line
module.exports = findTheOldest;
