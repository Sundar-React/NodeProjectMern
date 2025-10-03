const flattenArray = arr => {
    let flatArray = [];
    arr.forEach(element =>  Array.isArray(element) ? flatArray = flatArray.concat(flattenArray(element)): flatArray.push(element));
    return flatArray.sort((a,b) => a-b);
}

console.log(flattenArray([1, 2, 3, [1, 2, 5, [4,5]], [7,8,9]]));