const a = [1,2,3,4,6,7,8,9,10]
const b = [4,5,6,7,5,6,7,8]
const c = [7,8,9,10,1,2,3,4,5]
const d = [10,11,12,13,3,4,5,6,9]

const listofarray = (...n) => n;  

console.log(listofarray(...a, ...b, ...c, ...d));

const removeDuplicate = arr => arr.filter((item,index) => arr.indexOf(item)===index)

console.log((removeDuplicate(listofarray(...a,...b,...c,...d))).sort((a,b) => b-a))

