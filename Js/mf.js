//map transform each element

const a=[10,20,30]

const b=a.map(e=>e*2)
console.log(b)
//[ 20, 40, 60 ]

//flatmap map+flatten one level

const c=a.flatMap(e=>[e,e*2])
console.log(c)//[ 10, 20, 20, 40, 30, 60 ]


//aggregiate (reduce) combine array elemtn into a singel value

//sum example

const sum=a.reduce((acc,curr)=>acc+curr,0)
console.log(sum)


//grb by eg

const peoples=[
    {name:'a',age:21},
    {name:'b',age:20},
    {name:'c',age:21}
]

const grpby=peoples.reduce((acc,curr)=>{
    if(!acc[curr.age]){
        acc[curr.age]=[];
    }
   acc[curr.age].push(curr.name)
   return acc ;
},{})

console.log(grpby)




//excersise

// Q1. Double all numbers in [1, 2, 3, 4] using map.

const db=[1,2,3,4]
const dbr=db.map(e=> e*2)
console.log(dbr)

// Q2. Turn ['a', 'b'] into ['a','A','b','B'] using flatMap.

const fm=['a','b']
const fmr=fm.flatMap(e=>[e,e.toUpperCase()])
console.log(fmr)

// Q3. Compute the sum of [10, 20, 30, 40] using reduce.

const sa=[10,20,30,40]

const sm=sa.reduce((acc,curr)=>acc+curr,0)
console.log(sm)

// Q4. Group [{id:1,type:'fruit'}, {id:2,type:'veg'}, {id:3,type:'fruit'}] by type using reduce.

const it=[
    {id:1,type:'fruit'},
    {id:2,type:'veg'},
    {id:3,type:'fruit'}
]

const grp=it.reduce((acc,curr)=>{
    if(!acc[curr.id]){
        acc[curr.id]=[];
    }
    acc[curr.id].push(curr);
    return acc 
},{})
console.log(grp)
// Q5. Flatten [[1,2],[3,4],[5]] into [1,2,3,4,5] using reduce (without flat()).

const arr=[[1,2],[3,4],[5]]
const coar=arr.reduce((acc,curr)=>acc.concat(curr),[]);
console.log(coar)

