const getTheTitles = function (objects) {
    let arr = [];
    console.log(objects);
    for (let obj of objects) {
        arr.push(obj['title']);
    }
    return arr;
};

// Do not edit below this line
module.exports = getTheTitles;
