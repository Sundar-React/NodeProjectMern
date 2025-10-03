const arr = [
    { id: 1, date: 'Apr 16 2014 10:10:05 AM' },
    { id: 2, date: 'Apr 16 2014 10:10:06 AM' },
    { id: 3, date: 'Apr 16 2014 10:10:03 PM' },
    { id: 4, date: 'Apr 16 2014 10:10:04 AM' }
]
console.log(arr.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()))
