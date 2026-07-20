const users=[
    {id:1,name:'a',age:25},
    {id:2,name:'b',age:30},
    {id:3,name:'c',age:25}
]

//age 25
let agusers=users.filter(user=>user.age===25)

 agusers=users.filter(user=>{user.age===25})//[]

 agusers=users.filter(user=>{return user.age===25})//[ { id: 1, name: 'a', age: 25 }, { id: 3, name: 'c', age: 25 } ]

  agusers=users.filter((user)=>user.age===25)//[ { id: 1, name: 'a', age: 25 }, { id: 3, name: 'c', age: 25 } ]

console.log(agusers)



//get just names

const names=users.map(user=>(user.name))
console.log(names)//[ 'a', 'b', 'c' ]
//idand name

const idname=users.map(user=>({id:user.id,name:user.name}))
console.log(idname) 



//Q7 — Names of users age 25

const userstt = [
  {id:1, name:"Alice", age:25},
  {id:2, name:"Bob", age:30},
  {id:3, name:"Charlie", age:25}
];

const usedta=userstt.filter(user=>user.age==25).map(user=>({id:user.id,name:user.name}))

console.log(usedta)