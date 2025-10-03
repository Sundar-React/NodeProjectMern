/* FilterWeek */

const arr = [
    { id:1, week:'Sun',  isEnabled:false },
    { id:2, week:'Mon',  isEnabled:false },
    { id:3, week:'Tue',  isEnabled:true  },
    { id:4, week:'Wed',  isEnabled:false },
    { id:5, week:'Thur', isEnabled:true  },
    { id:6, week:'Fri',  isEnabled:false },
    { id:7, week:'Sat',  isEnabled:true  }
  ]
  
  const hhh = arr
                 .filter(item => item.isEnabled)
                 .map(item => item.week)
  
  console.log(hhh);