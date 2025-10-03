let people = [ 
    {id:1, name:'Alice', age:21}, 
    {id:2, name:'Alice', age:21},
    {id:3, name:'Alice', age:22},
    {id:1, name:'Alice', age:20},
    {id:2, name:'Alice', age:23},
    {id:1, name:'Alice', age:23},
    {id:7, name:'Alice', age:22},
    {id:7, name:'Alice', age:23}
];

let groupByAge = people.reduce((acc, person) => {
     if(!acc[person.age]) 
        acc[person.age] = [];
    acc[person.age].push(person);
    return acc;
}, {});

console.log(groupByAge);

// console.log(people.filter(item => item.age == 23));

// getByAge = productName => groupByAge[productName] ?? 'Enter Valid Product Name';
// console.log(getByAge(21));



    
// const hhh = {
//     20: [ { id: 1, name: 'Alice', age: 20 } ],
//     21: [
//       { id: 1, name: 'Alice', age: 21 },
//       { id: 2, name: 'Alice', age: 21 }
//     ],
//     22: [
//       { id: 3, name: 'Alice', age: 22 },
//       { id: 7, name: 'Alice', age: 22 }
//     ],
//     23: [
//       { id: 2, name: 'Alice', age: 23 },
//       { id: 1, name: 'Alice', age: 23 },
//       { id: 7, name: 'Alice', age: 23 }
//     ]
//   }

//   console.log(hhh[23])