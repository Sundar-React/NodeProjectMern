
const promise1 = Promise.reject(3);
const promise2 = Promise.resolve(4);

const promise3 = new Promise((resolve, reject) =>
  setTimeout(reject, 100, "❌"),
);

const promise4 = new Promise((resolve, reject) =>
  setTimeout(resolve, 100, "✅"),
);

let checkEven = new Promise((resolve, reject) => {
    let number = 8;
    number % 2 === 0 ? resolve("The number is even!") : reject("The number is odd!");
});

const promises = [promise1, promise2, promise3, promise4,  checkEven];

console.log(promises[4]);

Promise.allSettled(promises)
.then((results) => results.forEach((result) => console.log(result)))
.finally(() => console.log('Promises Served'));

// checkEven
//     .then((message) => console.log(message)) // On success
//     .catch((error) => console.error(error)) // On failure
//     .finally(() => console.log('Promise Served'));