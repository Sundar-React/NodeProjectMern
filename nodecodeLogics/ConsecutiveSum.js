const hasConsecutiveSum = (arr) => {
for(let i=0;i<arr.length-1;i++){
    if(arr[i]+arr[i+1]+arr[i+2] == 7)
     return true
}
return false
}

console.log(hasConsecutiveSum([1,6,7]));