const a = [2, 4, 6, 45, 70];

function sum(acc, x) {
  return acc + x;
}

const sum1 = a.reduce(sum, 0);
const sum2 = a.reduce((acc, x) =>  acc+x , 0)

console.log(sum1);
console.log(sum2);