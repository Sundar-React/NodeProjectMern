const items = [11, 2, 13, 1, 2, 3, 7, 8, 7, 1, 2, 3];

const noDuplicateItems = items.reduce((accumulator, item) => {
        !accumulator.includes(item) && accumulator.push(item);
        return accumulator.sort((a,b) => a - b);
}, []);

console.log(noDuplicateItems); 
