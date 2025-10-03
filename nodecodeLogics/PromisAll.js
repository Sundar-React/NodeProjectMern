fakeFetcher = (url, time, failIt = false)  =>
       () => new Promise((resolve, reject) => 
        setTimeout(() =>  failIt ? reject("API failed = "+url+" ❌") 
                                 : resolve("Data Received = "+url+" ✅"), time)
    );  

const p1 = fakeFetcher("P1", 1000);
const p2 = fakeFetcher("P2", 2000, true);
const p3 = fakeFetcher("P3", 3000);

const allData = Promise.allSettled([p1(), p3(), p2()]);

allData
.then((data) => console.log(data))
.catch((err) => console.log(err));

// Promise.allSettled =  function (promises) {
//     return new Promise(function ( resolve, reject) {
//         const result = [];
//         let completion = 0;
//         promises.forEach(function (promise, index) {
//             promise.then((data) =>  { 
//                 result[index] = {status : "fulfilled",  value: data};
//                 completion++;
//                 if(completion == promise.length){
//                     resolve(result);
//                 }
//             }).catch((err) => {});
//         })
//     })
// }