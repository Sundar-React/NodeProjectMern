const str = "a.b.c.d.e";
const strArr = str.split(".");
//console.log(strArr);
const obj = strArr.reduceRight((acc,next)  => {
         return {[next] : acc}
     });

// function cb(acc,next)  {
//     return {[next] : acc}
// }

console.log(JSON.stringify(obj));