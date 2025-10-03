const obj = {
    id:1,
    name:'Sundar',
    address:'Patna'
}
let bValue = 38;

const Class = Object.prototype;

Object.defineProperty(Class,'leng1', {
    get() {
        return Object.keys(obj).length;
    },
});

Object.defineProperty(Class,'leng2', {
    get() {
        return Object.values(obj).length;
    },
});

Object.defineProperty(Class,'leng3', {
    set: (eee) => {
        bValue = eee;
    },
    get: () => {
        return `Hello, I am ${bValue} years old.`;
    }
});

Object.prototype.introduce = (name, age) => {
    return `Hello, my name is ${name} and I am ${age} years old.`;
};

console.log(Class.leng1)
console.log(Class.leng2)
Class.len3 = 88;
console.log(Class.leng3)
console.log(Class.introduce('Sundar','40'))

// function getObjectLength() {

//     // Declare an object
//     exampleObject = {
//         id: 1,
//         name: 'Arun',
//         age: 30,
//         address:'Patna'
//     }

//     // Using Object.keys() method to get length
//     objectLength = Object.keys(exampleObject).length;
//     console.log(objectLength);
// }
// getObjectLength();


// console.log(Object.keys({
//     id: 1,
//     name: 'Arun',
//     age: 30,
//     address:'Patna'
// }));

// console.log(Object.values({
//     id: 1,
//     name: 'Arun',
//     age: 30,
//     address:'Patna'
// }));

// console.log(Object.keys({
//     id: 1,
//     name: 'Arun',
//     age: 30,
//     address:'Patna'
// }).length);