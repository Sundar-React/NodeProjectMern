var secondMax = function(arr) {
    var max = Math.max.apply(null, arr);
    arr.splice(arr.indexOf(max),1)
    return  Math.max.apply(null, arr);
};

console.log(secondMax([120,112,100,221,121]));