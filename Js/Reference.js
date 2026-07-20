// 2) Reference types

// Reference types hold collections or functions. Variables store references to them.

// object: { name: 'A' }

// array: [1,2,3]

// function: function f(){} or const f = () => {}

// Important behavior: assignment copies the reference, not the value.

const obj1 = {x: 1};
const obj2 = obj1;
obj2.x = 99;
console.log(obj1.x);

