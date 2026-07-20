a=[1,2]
console.log(a)
 // arr = [1, 2, 3]
//push
a.push(3)
console.log(a)
// returns 3, arr = [1, 2]
//pop
a.pop()
console.log(a)
//add forst
a.unshift(4)
console.log(a)
// arr = [1, 2, 3]
//remove fist
a.shift()

console.log(a)
  // returns 1, arr = [2, 3]
//splice
ar=[1,2,3,4]
ar.splice(1,2,9,9)//strti=2 and delte coutn =2 and number=9,9
console.log(ar)
// arr = [1, 9, 9, 4]

//slice
const sub=ar.slice(1,3)
console.log(sub)



//Q1 — Turn [10, 20, 30] into [5, 10, 20, 25, 30, 35]

b=[10,20,30]

b.unshift(5)

//5,10,20,30

b.splice(3,0,25)

//5,10,20,25,30

b.push(35)

console.log(b)