const arr=[10,20,30,40]

//find  return the frist satisfed value of cond

const found=arr.find(e=>e>20)
console.log(found)//30

//filter return the all eelmtn that satify the cond

const filtdata=arr.filter(e=>e>20)
console.log(filtdata)//30 40


//some chekc retur true fi  any one elemt ssatify  the cond

const smd=arr.some(e=>e>300)
console.log(smd)//false

//ever retur true if all elemtn safith hte ocnd

const evd=arr.every(e=>e>0)
console.log(evd)

//includes chekc if array contain the value

const fruits = ['apple', 'banana', 'mango'];
console.log(fruits.includes('banana')); // trued)

//indexOf — find first index of element (or -1)
console.log(fruits.indexOf('mango')); // 2
console.log(fruits.indexOf('orange')); // -1