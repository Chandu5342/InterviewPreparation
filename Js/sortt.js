const nums=[10,2,30]
nums.sort()//not work for number ii t will work for stirngs only
nums.sort((a,b)=>a-b)//asceding
console.log(nums)
nums.sort((a,b)=>b-a)//desing
console.log(nums)


//sort obj by keys
const ppl=[
    {name:"Alice",age:20},
    {name:"Bob",age:21}
]

ppl.sort((a,b)=>{return  b.age-a.age})
console.log(ppl)

//Iteration

//for
const arr=[1,2,3]
arr.forEach(n=>console.log(n*2))

//for of
for(var n of [10,20,30])
{
    console.log(n+20)
}


//spread and rest 

//spread

const a1=[1,2]
const a2=[3,4]
const  ak=[...a1,...a2]
console.log(ak)

//rest --collect reamaing elem

const [f,...s]=[1,2,3,4]
console.log(f,s)




// Q1. Sort [100, 5, 40, 2] in ascending order.

const sa=[100,5,40,2]
sa.sort((a,b)=>a-b)
console.log(sa)//2 5 40 100

// Q2. Sort [{name:'A',age:30},{name:'B',age:25}] by age descending.

let prs=[
    {name:"a",age:30},
    {name:'b',age:25}
]

prs.sort((a,b)=>b.age-a.age)
console.log(prs)

// Q3. Use forEach to log squares of [1,2,3,4].

let fe=[1,2,3,4]
fe.forEach(element => {
    console.log(element**element)
});

// Q4. Use for...of to print each character in 'hello'.

for(var i of  "hello")
{
    console.log(i)
}

// Q5. Combine [1,2] and [3,4] using spread.

// Q6. Destructure [10,20,30,40] to get first element and rest.