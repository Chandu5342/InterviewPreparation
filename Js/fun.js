//Function Declaration (hoisted — available before definition):
console.log(add(2,3))//5
function add(a,b)
{
    return a+b;
}

console.log(add(2,3))//5

//Function Expression (not hoisted):
//console.log(sum(2,3))//errro
const sum=function(a,b){
    return a+b;
}
console.log(sum(2,3))//5


//Arrow Function (shorter, no own this):

const square = (n) => n * n;
console.log(square(4)); // 16



// 2️⃣ Parameters vs Arguments

// Parameters: placeholders in function definition.

// Arguments: actual values you pass.

function greet(name) { // name = parameter
  console.log(`Hello ${name}`);
}
greet("Alice"); // "Alice" = argument




//default parameter

function display(name="hello")
{
    console.log(`hai ${name}`)
}
display("ram")


//rest paramaters--Collects multiple arguments into an array:

function respa(...nums)
{
    return nums[0]
}

console.log(respa(2,3,4,5))//2



//hight order funtoin--A function that takes another function as parameter OR returns a function.

//Used a lot in map, filter, reduce.

function hof(arr,exp)
{
    return arr.map(exp)
}

console.log(hof([2,3,4,5],x=>x*2))//[ 4, 6, 8, 10 ]


function mulpier(num)
{
    return function(v){
        return  num*v 
    }
}

const db=mulpier(3)
console.log(db(2))//6