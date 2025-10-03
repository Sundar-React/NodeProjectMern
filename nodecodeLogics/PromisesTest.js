const promise1 = Promise.resolve(3);

const promise2 = new Promise((resolve, reject) =>
  setTimeout(reject, 100, "foo"),
);

const promise3 = new Promise((resolve, reject) =>
  setTimeout(reject, 100, "foo1"),
);

const promises = [promise1, promise2, promise3];

Promise.allSettled(promises).then((results) =>
  results.forEach((result) => console.log(result)),
);

