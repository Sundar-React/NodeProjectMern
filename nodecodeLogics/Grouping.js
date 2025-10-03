let people = [
    { name: "John",    age: 21, salary: 150000 },
    { name: "Oliver",  age: 55, salary: 150000 },
    { name: "Michael", age: 55, salary: 180000 },
    { name: "Dwight",  age: 19, salary: 150000 },
    { name: "Oscar",   age: 21, salary: 170000 },
    { name: "Kevin",   age: 55, salary: 160000 },
];

groupBy = (objectArray, property) => {
    return objectArray.reduce((accumulator, currentObject) => {
        let key = currentObject[property];
        if (!accumulator[key])
            accumulator[key] = [];
        accumulator[key].push(currentObject);
        return accumulator;
    }, {});
}

let groupedPeople = groupBy(people, "age");
console.log(groupedPeople);