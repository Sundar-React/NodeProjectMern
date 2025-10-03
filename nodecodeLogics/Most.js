let mulArray = [[3, 5], [111, 7], [12, 9, 13, 19, 3, 5]]

let newArray = mulArray.reduce((accumulator, curValue) => 
accumulator
          .concat(curValue)
          .sort((a,b) => a-b)
          .filter((item,index) => accumulator.indexOf(item) !== index)
,[])

console.log(newArray);

