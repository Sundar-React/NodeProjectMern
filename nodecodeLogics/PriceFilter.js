const prices = {
    pizza  : { small :350, big : 450 },
    burger :  { small :350, big : 450 },
    salad  : { small :350, big : 450 },
    bread  : { small :350, big : 450 }
};


const fort = {
    '20': [ { id: 1, name: 'Alice', age: 20 } ],
    '21': [
      { id: 1, name: 'Alice', age: 21 },
      { id: 2, name: 'Alice', age: 21 }
    ],
    '22': [
      { id: 3, name: 'Alice', age: 22 },
      { id: 7, name: 'Alice', age: 22 }
    ],
    '23': [
      { id: 2, name: 'Alice', age: 23 },
      { id: 1, name: 'Alice', age: 23 },
      { id: 7, name: 'Alice', age: 23 }
    ]
  }

// console.log((getPrice = (productName) => {
//     return prices[productName] ?? 'Enter Valid Product Name';
// })('salad'));


// console.log((getPrice = productName => prices[productName]['small'] ?? 'Enter Valid Product Name')('salad'));

getPrice = productName => prices[productName] ?? 'Enter Valid Product Name';
console.log(getPrice('bread'));