let people = [ 
    {id:1, name:'Alice', age:21}, 
    {id:2, name:'Alice', age:21},
    {id:3, name:'Alice', age:22},
    {id:4, name:'Alice', age:20},
    {id:5, name:'Alice', age:23},
    {id:6, name:'Alice', age:23},
    {id:7, name:'Alice', age:22},
    {id:8, name:'Alice', age:23}
];

const data1 = people.filter(item => item.age == 20);
const data2 = people.filter(item => item.age == 21);
const data3 = people.filter(item => item.age == 22);
const data4 = people.filter(item => item.age == 23);

const listofarray = (...n) => n;  

console.log(listofarray(data1, data2, data3, data4));


