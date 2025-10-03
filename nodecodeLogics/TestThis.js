class Person {
    constructor(name = '', address = '') {
        this.name = name;
        this.address = address;
    }
    fn = () => {
        console.log(this.name, this.address)
    }
}


const person = new Person('Sundar', 'Kumar');

const copyFn = person.fn;
copyFn();