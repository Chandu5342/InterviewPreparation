const obj={name:"name",age:21}

console.log(obj["name"],obj.name)//
//// dot notation → "Alice"
//// bracket notation → 25
console.log(obj["age"],obj.age)

//adding or removing key

const ado={}
ado.id=1
ado["name"]="hello"
console.log(ado)//{ id: 1, name: 'hello' }

delete ado.name
console.log(ado)//{ id: 1 }


//obj methods
console.log(Object.keys(obj))//[ 'name', 'age' ]
console.log(Object.values(obj))//[ 'name', 21 ]
console.log(Object.entries(obj))//[ [ 'name', 'name' ], [ 'age', 21 ] ]


//mergin obj
const o1={a:1,b:2};
const o2={b:3,c:2}
let res={...o1,...o2}
console.log(res)//{ a: 1, b: 3, c: 2 }
res=Object.assign({},o1,o2)
console.log(res)//{ a: 1, b: 3, c: 2 } Later properties overwrite earlier ones (b:2 → b:3


///optional chaining

const user={profile:{email:"a@gmail.com"}}
console.log(user.profile?.email)//Prevents errors when accessing deep properties — returns undefined if missing.


//obj  disturction

const per={name:"alice",age:30,city:"ny"}

const {name,age}=per 
console.log(name,age)//alice 30

const {city:dup}=per
console.log(dup)//ny

//shallow and deep copy

//shallow copu
const  sobj={a:1,b:{c:2}}
const copy1={...sobj}//refernce 
copy1.b.c=99
console.log(sobj)//{ a: 1, b: { c: 99 } }

//deep copy
const obj2=structuredClone(sobj)
obj2.b.c=123;
console.log(sobj,obj2)//{ a: 1, b: { c: 99 } } { a: 1, b: { c: 123 } }

