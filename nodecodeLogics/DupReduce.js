let array = [2, 5, 7, 5, 12, 9, 7, 5, 4, 3, 5, 2, 4, 15]

let newArray = array.reduce((accumulator, curValue) => {
    accumulator.indexOf(curValue) === -1 && accumulator.push(curValue)
    return accumulator.sort((a,b) => a-b)
}
, []);

console.log(newArray);

