const message = ['JavaScript ', 'is ', 'fun'];

const joinStrings = (accumulator, currentValue)  => accumulator + currentValue;

let joinedString = message.reduce(joinStrings,'');
console.log(joinedString);

