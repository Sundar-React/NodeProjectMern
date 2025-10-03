let initialValue = 0

//let obj = [{n: 5}, {n: 9}, {n: 13}, {n: 25}, {n: 40}]
let sum = [{n: 5}, {n: 9}, {n: 13}, {n: 25}, {n: 40}].reduce((accumulator, curValue) => accumulator+curValue.n ,initialValue)

console.log(sum);
