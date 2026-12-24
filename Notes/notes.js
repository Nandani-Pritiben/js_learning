Js Notes - GitHub setup desktop
Variable - let,var,const
datatype - number 2 to power 53
bigint 
string ""
boolean true/ false
null => standalone value = typeof(null) // object
undefined => undefined // typeof(undefined) =>undefined 
symbol => unique 

===
conversion of types 

let num=Number(Score) // for conert in number
same for String(Score) // for convert in string // 
Boolean(Score)
Symbol(Score)
"33" => 33
"33" => NaN
true=> 1 false=>0
1=> true 0=>false
"" => false
"h" => true
=======

increment decrement postfix prefix

x++
++x

code redable is require

1+1+"2" op 22
"2" + 1 + 1 op 211 
// js after string it is completely consider as string before string it cinsider as num

console.log(2>1);
console.log(2>=1);
console.log(2<1);
console.log(2==1);
console.log(2!=1);
2**3

console.log("2">1); //false
console.log(null >0) //false
console.log(null>=0) //true
console.log(null==0) //false

undefined==0 // false
undefined<0 // false
undefined>0 // false


"2"===2 //false
--------------------
//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3



===================


stack heap

stack is changed it pass copy value in this scenario so only b change not a 

let a=9;
let b=a;
b=1;
then console.log(a) //not change 9 as it is because only val copy

// in heap object copy is give reference so not copy it give direct reference 

// let myObj={
userName="abc@gmail.com"
}
let obj2=myObj;
obj2.userName="neha@google.com"
// then console.log(myObj)// udername changed because direct reference

==============

const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('hitesh-hc-com')

// console.log(gameName[0]);
// console.log(gameName.__proto__);


// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne = "   hitesh    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log(url.includes('sundar'))

console.log(gameName.split('-'));

=====================
Number.MIN_VALUE;
Number.MAX_VALUE;
Number.MIN_SAFE_INTEGER;
Number.MAx_SAFE_INTEGER;

const hundred=1000000
console.log(hundred.toLocaleString('en-IN')); // local string comma lagavava 1,00,000
hundred.toPrecision(4);// give precise value all see here give 100e+6 something ..
but num=123.56344 //for this toPrecision(3) give 124 which is good

num.toFixed(2) // this is give two num after decimal and round off so op is 123.56

let balance=1234;

for length calculate = balance.toString().length

===============================

Math Library 

(Math.random() * 10 ) +1; // Math.random give 0 to 1 value
let nums=[1,2,3]
Math.max(...nums);// give 3
Math.min(...nums); // give 1

let n=4.3
Math.ceil(n) // give 5

Math.floor(n) // give 4
Math.round(n) //give 4
let n1=4.6;

let num=-9;
Math.abs(-9)// 9 positive convert if negative 
Math.rond(n1)//give 5
======================

Date is object in js
 const newDate = new Date("2026-12-20"); // Sunday

console.log(newDate.toLocaleString(undefined, { weekday: 'long' }));   // "Sunday"
console.log(newDate.toLocaleString(undefined, { weekday: 'short' }));  // "Sun"
console.log(newDate.toLocaleString(undefined, { weekday: 'narrow' })); // "S"
    const newDate = new Date("2026-12-20"); 

console.log(newDate.toLocaleString(newDate));// 20/12/2026, 5:30:00 am

newDate.getDay() // give 20
newDate.getMonth() // give 11 because month start at 0 = jan
newDate.getYear() // give year 
Date.now() // give timestamp


In JavaScript, getTime() is a Date method that returns the number of milliseconds elapsed since January 1, 1970, 00:00:00 UTC (the Unix Epoch).

new Date("2030-09-07"); // Sat Sep 07 2030 ... (ISO format is safest)
new Date(2030, 8, 7);   // Sat Sep 07 2030 ... (month is 0-indexed: 8 = September)
newDate.toString() or console.log((newDate.toDateString())); // 
Sun Dec 20 2026 10:13:15 GMT+0530 (India Standard Time)

===================================

Array are resizable and allow different types also and array is object 

Array inside aray also allow 

Array are in js is Shallow copy 

shallow copy means properties are same reference point 
deep copy means properties are not share same reference point 

const arr=new Array(1,"nirali",true,undefined,null,Symbol(123));

const arr=[1,2,3,4,"Nirali",true,Symbol(123),null,undefined];
arr.push(9);
console.log(arr); // (7) [1, 'nirali', true, undefined, null, Symbol(123), 9]

arr.pop(); // (1,"nirali",true,undefined,null,Symbol(123))

arr.unshift(9);//(7) [9, 1, 'nirali', true, undefined, null, Symbol(123)] shift all element for insert 9 which take more operation 

arr.shift(9); // remove first element // (5) ['nirali', true, undefined, null, Symbol(123)]


arr.includes(5) // check this element exist in array or not answer in Boolean true or false

arr.indexOf(5) // output -1 for not exist element 

arr.indexOf(true) // op = 2
 for join not work on Symbol because it is not allowed to convert symbol to String join
is convert in array object to string 

const arr=new Array(1,"nirali",true);
arr.includes(5);
const arr1 = arr.join();
console.log(arr1); // 1,nirali,true
console.log(typeof arr1);   // string


slice vs splice 
syntax slice (start Index,stop Index)
// slice cannot change after slicing  
const arr=new Array(1,"nirali",true,null,undefined);
arr.includes(5);
const arr1 =  arr.slice(1,4);
// console.log(arr1);
console.log(arr1);//(3) ['nirali', true, null]
console.log(arr);// (5) [1, 'nirali', true, null, undefined]

splice remove element from the array 

splice(start Index,Remove Element , item 1,item2)


const arr=new Array(1,"nirali",true,null,undefined);
arr.includes(5);
const arr1 =  arr.splice(1,4);
// console.log(arr1);
console.log(arr1);
console.log(arr);

const fruits = ["Apple", "Banana", "Cherry", "Date"];

// 1. Remove elements: at index 1, remove 2 items
const removed = fruits.splice(1, 2); 
// fruits is now ["Apple", "Date"]
// removed is ["Banana", "Cherry"]

// 2. Add elements: at index 1, remove 0 items, insert "Mango"
fruits.splice(1, 0, "Mango"); 
// fruits is now ["Apple", "Mango", "Date"]

// 3. Replace elements: at index 1, remove 1 item, insert "Kiwi" and "Peach"
fruits.splice(1, 1, "Kiwi", "Peach"); 
// fruits is now ["Apple", "Kiwi", "Peach", "Date"]


Array take as  a array input 

const fruits = ["Apple", "Banana", "Cherry", "Date"];

// 1. Remove elements: at index 1, remove 2 items
const fruits2 = ["Apple", "Kiwi", "Peach", "Date"]; 
 
fruits.push(fruits2);
console.log(fruits); // op => [  
  'Apple',                                          
  'Banana',                                            
  'Cherry',
  'Date',               
  [ 'Apple', 'Kiwi', 'Peach', 'Date' ]
]

// concat and spread operator doing same (...arrayName) add and join in new array not modify existing array  

const fruits = ["Apple", "Banana", "Cherry", "Date"];

// 1. Remove elements: at index 1, remove 2 items
const fruits2 = ["Apple", "Kiwi", "Peach", "Date"]; 
 
const f=fruits.concat(fruits2);
console.log(f);[
  'Apple',  'Banana',
  'Cherry', 'Date',
  'Apple',  'Kiwi',
  'Peach',  'Date'
]
console.log(fruits);[ 'Apple', 'Banana', 'Cherry', 'Date' ]


f= [...fruits,...fruits1];
console.log(f);

// flat is used that connect all element 

const fruits2 = [[
  'Apple',  'Banana',
  'Cherry', 'Date',
  'Apple',  'Kiwi',
  'Peach',  'Date'
],
[ 'Apple', 'Banana', 'Cherry', 'Date' ,[1,2,3,4]]]; 
 
const f= fruits2.flat(Infinity); //   'Date',   'Apple',  'Kiwi','Peach',  'Date', 'Apple','Banana', 'Cherry', 'Date', 1,        2,        3, 4]
console.log(f);
console.log(fruits);

let s1=100;
let s2=200;
let s3=300;
console.log(Array.of(s1,s2,s3)) // [100,200,300]

console.log(Array.isArray(s1)) // for check isArray() array exist => true or false

console.log(Array.from(s1)) // for array but integer,object not spread but for string it is spread op= []

s1="Neha"
console.log(Array.from(s1)) // s1=['N','e','h','a']


// Object 

// singleton = create by constructor

Object.create

// Object literals

const obj={
    name:"neha",
    email:"neha@gmail.com",
    "full name":"Neha khalas"

}
console.log(obj.email); // op 
console.log(obj["email"]); // use this 2 method for fetch obj element

// for symbol and full name  use [] for fetch where . is not allowed

use like this and one more thing in use [] for declare symbol property value otherwise it give undefined

let mySim=Symbol("mySim");
const obj={
    name:"neha",
    email:"neha@gmail.com",
    "full name":"Neha khalas",
    [mySim]: "key"
}
console.log( obj[mySim]);
console.log(obj); // this give actual output    {
  name: 'neha',
  email: 'neha@gmail.com',
  'full name': 'Neha khalas',
  [Symbol(mySim)]: 'key'
}
   // freeze method

console.log(obj["email"]);// neha@gmail.com
Object.freeze(obj) // do not change email or anything after freeze see op = 
obj.email="n@gmail.com";
console.log(obj.email);  // neha@gmail.com
  
// for adding a function in obj

obj.greeting= function (){
    console.log("Hello World");
    
}
console.log(obj); // {
  name: 'neha',
  email: 'neha@gmail.com',
  'full name': 'Neha khalas',
  greeting: [Function (anonymous)], // These one 
  [Symbol(mySim)]: 'key'
}

// for check object hold that property or not ise hasOwnProperty() give op in Boolean true or false 

console.log(obj.hasOwnProperty('isLoggedIn')); // op false

// Object.keys(obj_name) give keys of object in array 
console.log(Object.keys(obj)); // [ 'name', 'email', 'full name', 'greeting' ]

// Object.values(obj_name) give values of object in array 
console.log(Object.values(obj)); // [ 'neha', 'neha@gmail.com', 'Neha khalas', [Function (anonymous)] ]

// Object.entries(obj_name) give key value pairs of object in array 
console.log(Object.entries(obj)); // [
  [ 'name', 'neha' ],
  [ 'email', 'neha@gmail.com' ],
  [ 'full name', 'Neha khalas' ],
  [ 'greeting', [Function (anonymous)] ]
]

// how to join 2 obj using spread operator 

const obj1={
    id1:1,
    email1:'fgh@gmail.com'
}
const obj2={
    id13:2,
    email23:'fghklh@gmail.com'
}
const obj3= {...obj1,...obj2};
console.log(obj3); // Warning :if your keys are same then only store last override key data

// use assign method for join 2 obj

const obj3= Object.assign(obj1,obj2);
console.log(obj1); 
console.log(obj3);
// {
  id1: 1,
  email1: 'fgh@gmail.com',
  id13: 2,
  email23: 'fghklh@gmail.com'
}

 but in assign method add all merge obj in firt mention obj that is why obj1 and obj3 are same store so that is why use {} new obj empty {} first declare so that they are not changing obj1 

const obj3= Object.assign({},obj1,obj2);
console.log(obj1); 
console.log(obj3);  
 // op  { id1: 1, email1: 'fgh@gmail.com' }
{
  id1: 1,
  email1: 'fgh@gmail.com',
  id13: 2,
  email23: 'fghklh@gmail.com'
}

// for directally connect 2 obj use this 
const obj3= {obj1,obj2};
console.log(obj1); 
console.log(obj3); 
// op  { id1: 1, email1: 'fgh@gmail.com' }
{
  obj1: { id1: 1, email1: 'fgh@gmail.com' },
  obj2: { id13: 2, email23: 'fghklh@gmail.com' }
}

// for fetching inside another inside obj data like this 

const obj1={
    id1:1,
    email1:'fgh@gmail.com'
, obj2:{
    id13:2,
    email23:'fghklh@gmail.com',
    obj3:{
        fullname:"neha"
    }
}
}
 
console.log(obj1.obj2); //  { id13: 2, email23: 'fghklh@gmail.com', obj3: { fullname: 'neha' } }
console.log(obj1.obj2.obj3); // { fullname: 'neha' }
console.log(obj1); // {
  id1: 1,
  email1: 'fgh@gmail.com',
  obj2: { id13: 2, email23: 'fghklh@gmail.com', obj3: { fullname: 'neha' } }
}
// ?. optional chaining operator 
console.log(obj1.obj25?.obj3); // use  optional chaining operator that is use when object may be exist then give op otherwise return undefinrd or null

// create singleton object 
const tinderUser = new Object();
console.log(tinderUser); // {}

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor
// destructuring this is use in object destructurind {} use in react props instead of multiple time use props.propertyName use {propertyName} this type directally

// for use shortname of property below this like instead of long name courseInstructor use
instructor  
const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// for json define use key and value pair in string both are strings 

// Example 
// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

[
    {},
    {},
    {}
]

===========================================

Function 
==================================


// for default pass value and when value have than override example

function loginUserName(name="Sam"){
    return `Hi! ${name}`;
}
console.log(loginUserName()); // undefinef

console.log(loginUserName("Neha"));// Hi! Neha



// When parameter function not give arguments then 

function loginUserName(name){
    return `Hi! ${name}`;
}
console.log(loginUserName()); // in this when no value assign give undefined ask in Interview  op => undefined

console.log(loginUserName("Neha")); // Hi! Neha


//also use in react when username is undefined means we have not have this type example 

function loginUserName(name){
    if(!name){
        console.log("please Enter Your name"); 
        return;
        
    }
    return `Hi! ${name}`;
}
console.log(loginUserName()); // undefined 

// in js falsy value is undefined so if pass in if undefined diractally then take false so
if not execute 
 // after return not execute line in function 



// how to pass argument as object in function
// 1. as object 
const user={
    username:"Neha",
    price:100
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
    
}
handleObject(user);// user object declare then pass
// 2. object direct pass 

handleObject({
    username:"Nirali",
    price:150
}) // passed as an object direct 


// ask in Interview op of this

function calculateCartPrice(...num1){
    return  num1;
}

console.log(calculateCartPrice(200,400,500,2000));
// op =>  [ 200, 400, 500, 2000 ]

{ val1: 200, val2: 400, num1: [ 500, 2000 ] }

=================================================
// Scopping Block Scope vs Global scope 

// for Interview Global scope of node and browser both are different 

// block scope means {} and global scope means all can access 

==============================================

// some topic discussion about hoisting 
// function declaration two 
// 1. function declare 

function add(a,b){
 return a+b;
}

// 2. this is call expression that declare function in variable

const myFun=function add(a,b){
let result=a+b;
return result
}

// in first case hoisting is work 

//means 

console.log(add(1,2)) // here give op=> 3
function add(a,b){
 return a+b;
}

// but here give reference error because it declare in variable expression 

console.log(add(1,2)) => Reference 
const myFun=function add(a,b){
let result=a+b;
return result
}

// Outer function access inner function variable not allow , inner functtion can access outer function var

// Arrow Function 

// arrow function return object in ()

const addTwo = (num1,num2) => ({username:"Neha"});
console.log(addTwo(1,2));

//  return directally without using return keyword

const addTwo = (num1,num2) => num1+num2;
console.log(addTwo(1,2));

//  return directly without using return keyword

const addTwo = (num1,num2) => (num1+num2);
console.log(addTwo(1,2));

//  simple declaration of arrow function

const addTwo = (num1,num2) => {
    return (num1+num2);
}
console.log(addTwo(1,2));

// this keyword

// In JavaScript, the this keyword arrow function refers to the object that is currently executing the function

const chai = () => {
    let username="hitesh"
    console.log(this); // in here this keyword give empty onject op=> {}
    
}
chai();
// but in browser it give window object as a global this keyword in console.log() because before this js run in browser that is why it give window object

// this keyword in function with var give undefined 

// This prints undefined because the this keyword only works on object properties, not local variables declared inside a function.

const chai = function() {
    let username="hitesh"
    console.log(this.username); 
    
}

chai(); // undefined

// in global give op undefined outside function same
console.log(this); // undefined

// in function this keyword give details 

function add(){
    console.log(this);
}
add(); // op is =>
<ref *1> Object [global] {
  global: [Circular *1],
  clearImmediate: [Function: clearImmediate],
  setImmediate: [Function: setImmediate] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  clearInterval: [Function: clearInterval],
  clearTimeout: [Function: clearTimeout],
  setInterval: [Function: setInterval],
  setTimeout: [Function: setTimeout] {
    [Symbol(nodejs.util.promisify.custom)]: [Getter]
  },
  queueMicrotask: [Function: queueMicrotask],
  structuredClone: [Function: structuredClone],
  atob: [Function: atob],
  btoa: [Function: btoa],
  performance: [Getter/Setter],
  fetch: [Function: fetch],
  navigator: [Getter],
  crypto: [Getter]
}

// here in function this fetch current data 

const user={
    username:"hitesh",
    price:999,

    welcomeMessage: function(){
        console.log(`${this.username}, welcome to windows`); 
        console.log(this);
        
        
    }
}

user.welcomeMessage()
user.username="sam"
user.welcomeMessage()

op=> hitesh, welcome to windows
{
  username: 'hitesh',
  price: 999,
  welcomeMessage: [Function: welcomeMessage]
}
sam, welcome to windows
{
  username: 'sam',
  price: 999,
  welcomeMessage: [Function: welcomeMessage]
}

===========================================================
//IIFE = an IIFE (Immediately Invoked Function Expression) prevents global scope pollution by creating a private, isolated scope for its variables that disappears as soon as the function finishes running.
=======================================================


1. The Problem: Global Scope Pollution

Without an IIFE, variables declared at the top level attach to the global scope (window in browsers). If two scripts use the same variable name, they accidentally overwrite each other.


// Script 1
var dbConnection = "Connected to Main DB";

// Script 2 (Accidentally overwrites Script 1's variable!)
var dbConnection = "Connected to Test DB";

console.log(dbConnection); // "Connected to Test DB" (Global collision!)



2. The Solution: Using an IIFE

Wrapping your code inside (function() { ... })() executes it immediately while keeping all variables trapped inside its own local scope.

// Named or unnamed IIFE
(function() {
  const dbConnection = "Connected to Main DB";
  const secretKey = "12345";
  
  console.log(`Inside IIFE: ${dbConnection}`); // Works fine here
})();

// Outside the IIFE, the global scope stays completely clean:
console.log(typeof dbConnection); // "undefined"
console.log(typeof secretKey);    // "undefined"



3. Passing Arguments & Arrow Function Syntax

You can also pass global objects into an IIFE safely or write it using modern arrow function

// Arrow Function IIFE with an argument
((user) => {
  const greeting = `Welcome, ${user}!`;
  console.log(greeting); // Output: "Welcome, Hitesh!"
})("Hitesh");

// Note: Always put a semicolon (;) before an IIFE if another statement precedes it!

// Named IIFE

// Named or unnamed IIFE
(function add(){
  const dbConnection = "Connected to Main DB";
  const secretKey = "12345";
  
  console.log(`Inside IIFE: ${dbConnection}`); // Works fine here
})();

===============================
understand how js execute
====================================
global execution context=>memory phase, and execution,
functional exection context,eval execution context 

call stack lifo
first put global execution context in this make 2 in memory phase store memory means declare var and function body and
then in execution phase  assign actual value to the var and execute result give  return to the global context

after gec it call function execution context in this have own memory phase and execution context above in  call stack 
after complete it pop all process run call stack in call stack in gec

=========================================
Control flow => if,if else,else if, Comparison,Switch case for Interview if we are not use break than execute all after correct condition and default also, Truthy and falsie for Interview,?? operator and 
?.
===========================

// if
const isUserloggedIn = true
const temperature = 41

// if ( temperature === 40 ){
//     console.log("less than 50");
// } else {
//     console.log("temperature is greater than 50");
// }

// console.log("Execute");
// <, >, <=, >=, ==, !=, ===, !== // Strictally not equality check datatype or val for !==

// const score = 200

// if (score > 100) {
//     let power = "fly"
//     console.log(`User power: ${power}`);
// }

// console.log(`User power: ${power}`);


// const balance = 1000

// if (balance > 500) console.log("test"),console.log("test2");

// if (balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");
    
// } else if (balance < 900) {
//     console.log("less than 750");
    
// } else {
//     console.log("less than 1200");

// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}


// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

const month = "march"

switch (month) {
    case "jan":
        console.log("January");
        break;
    case "feb":
        console.log("feb");
        break;
    case "march":
        console.log("march");
        break;
    case "april":
        console.log("april");
        break;

    default:
        console.log("default case match");
        break;
}



const userEmail = []

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}

// falsy values

// false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values
// "0", 'false', " ", [], {}, function(){}

// if (userEmail.length === 0) {
//     console.log("Array is empty");
// }

const emptyObj = {}

if (Object.keys(emptyObj).length === 0) {
    console.log("Object is empty");
}

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1 = 5 ?? 10
// val1 = null ?? 10
// val1 = undefined ?? 15
val1 = null ?? 10 ?? 20



console.log(val1);

// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")

=========================================
basic for loop structure,break and continue statement
=====================================================

for (let i = 1; i <= 10; i++) {
    //console.log(`Outer loop value: ${i}`);
   for (let j = 1; j <= 10; j++) {
    //console.log(`Inner loop value ${j} and inner loop ${i}`);
    //console.log(i + '*' + j + ' = ' + i*j );
   }
    
}



let myArray = ["flash", "batman", "superman"]
//console.log(myArray.length);
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    //console.log(element);
    
}

// break and continue

// for (let index = 1; index <= 20; index++) {
//     if (index == 5) {
//         console.log(`Detected 5`);
//         break
//     }
//    console.log(`Value of i is ${index}`);
    
// }

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log(`Detected 5`);
        continue
    }
   console.log(`Value of i is ${index}`);
    
}

=====================================
while => check condition then execute
or do while loop=> first execution complete before condition check after all iteration check condition then execute

====================================
forEach Loop
====================================


const myObj=[
  {
    languageName:"JavaScript",
    extension:"js"
  },
  {
    languageName:"Java",
    extension:"java"
  },
  {
    languageName:"Python",
    extension:"py"
  }
]
myObj.forEach((item)=>{
  console.log(item);//1.
  console.log(item.languageName);//2.
  console.log(item.extension);//3.
  
})
op=> //1.{ languageName: 'JavaScript', extension: 'js' }
JavaScript //2.
js//3.
{ languageName: 'Java', extension: 'java' }
Java
java
{ languageName: 'Python', extension: 'py' }
Python
py 

// using foreack extract element,item,index
const arr=[
   "JavaScript",
"Java"
]
arr.forEach((item,index,arr)=>{
  console.log(item);
  console.log(index); // because in arr index start 0 that is why 0
  console.log(arr);
  
})

// function work on each element 


function printMe(item){
  console.log(item);
  
}
const num=[1,2,3,4];
num.forEach(printMe);// on array each element execute callback function 

//coding   

 const coding=["neha","nirali","harsh"];

 coding.forEach(function (value){
  console.log(value);
  
 })

const map=new Map();
map.set("in","India");
map.set("US","United Status");

// map is  remember insertion order

// Object iteration for .. of loop not work properly it give obj not iterable type error but with Object.keys(Obj_name) it work or value same as

const myObj={
  js:"javascript",
  py:"python"
}
for(const key of Object.values(myObj)){
  console.log(key,myObj[key]);
  
} => op => js javascript
py python

const myObj={
  js:"javascript",
  py:"python"
}
for(const val of Object.values(myObj)){
  console.log(val);
  
} => javascript
python
// use for in loop for object plain js

// Object is iterable
const myObj={
  js:"javascript",
  py:"python"
}
for(const key in myObj){
  console.log(key,myObj[key]);
  
} 

// map is key value pair and unique key
// it store in hash table internally O(1) for lookup and a search tree with O(log(N)) lookup 
const map=new Map();
map.set("in","India")
map.set("us","USA")
map.set("uk","UK")
for(const key of map){
  console.log(key); //  Print all map with key and value op=> [ 'in', 'India' ]

console.log(key,map(key));
  
}

// for of iterate on array example

// ["","",""];
// [{},{},{}];

const nums=[1,2,3,4,5];

for(const num of nums){
  console.log(num); // op=> 1 2 3 4 5
  
}


// for of loop on String

const greetings="Hello World";

for(const greet of greetings){
  console.log(`Each char is ${greet}`); 
  
} => op  Each char is H
Each char is e
Each char is l
Each char is l
Each char is o
Each char is  
Each char is W
Each char is o
Each char is r
Each char is l
Each char is d


const map=new Map();
map.set("in","India")
map.set("us","USA")
map.set("uk","UK")
for(const [key,value] of map){
  console.log(key); //   print key

console.log(key,value);// print key and their value 
  
} => op => in
in India
us
us USA
uk
uk UK

// for in loop for array

const myArr=[
   "js",
  "py" 
]
for(const key in  myArr){
  console.log(key);
  console.log(key,myArr[key]);
  
} op=> 0
0 js
1
1 py


const myArr=[
   "js",
  "py" 
]
const values= myArr.forEach((item)=> {
  console.log(item); // item
  return item; // return undefined 
  
})
console.log(values); // undefined print

op=> js
py
undefined


const myNums=[1,2,3,4,5];

let val=myNums.filter((num)=>num>1); // callback function

console.log(val);

//[ 2, 3, 4, 5 ]


========================
filter=> create new array apply on array element condition
=============================
// const coding = ["js", "ruby", "java", "python", "cpp"]


// const values = coding.forEach( (item) => {
//     //console.log(item);
//     return item
// } )

// console.log(values);

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNums.filter( (num) => {
//     return num > 4
// } )

// const newNums = []

// myNums.forEach( (num) => {
//     if (num > 4) {
//         newNums.push(num)
//     }
// } )

// console.log(newNums);


const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  let userBooks = books.filter( (bk) => bk.genre === 'History')

  userBooks = books.filter( (bk) => { 
    return bk.publish >= 1995 && bk.genre === "History"
})
  console.log(userBooks);
======================================================

map => transform array element = create new array
====================================


const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})

const newNums = myNumers
                .map((num) => num * 10 )
                .map( (num) => num + 1)
                .filter( (num) => num >= 40)

console.log(newNums);

========================================
reduce=> add all element
=================================================

const myNums = [1, 2, 3]

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)

const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)

console.log(myTotal);


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay);

=======================================================================

DOM means Document Object Model= it represt webpage html in tree structure so that anyone can easily access and modify


=============================================================================================================================

[window]=>[HTML] 2 child=> [HEAD] Child | Body CHILD => Title => Text Mode | Meta Tag => attribute =>For Body Multiple child+>div.h1.etc+> attribute

=================================================================
write this in console.log js wekipedia 
========================================================

const myH2=document.querySelectorAll('.mw-heading.mw-heading2') => undefined
myH2[0].innerText => 'History'
myH2 => NodeList => NodeList(14) [div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2, div.mw-heading.mw-heading2]

myH2.forEach(function(l){
l.style.color='yellow'
}) => give yellow headings in screen


myH2.forEach(function(l){
l.style.color='yellow',
    l.style.backgroundColor="green",
    l.style.padding="10px"
})

myH2.forEach(function(l){
l.style.color='yellow',
    l.style.backgroundColor="green",
    l.style.padding="10px",
    l.innerText="Neha"
})

const myH3=document.querySelectorAll('.mw-heading.mw-heading3') => undefined

myH3[0].innerText=>'Creation at Netscape'


// Dom methods

document.getElementById('title') => op= <h1 id="title" class"heading">DOM Manipulation</h1>

document.getElementById('title').id => 'title'

document.getElementById('title').className => 'heading' use className for fetching class 

document.getElementById('title').getAttribute('id') => 'title'

// Attribute means id,class etc...

document.getElementById('title').getAttribute('class') => 'heading'

document.getElementById('title').setAttribute('class','test') => override class name change heading to test

const title=document.getElementById('title') => assign val
title.style.backgroundColor="green" => apply green color on h1 tag 
title.style.padding="15px" => '15px'
title.style.borderRadius="15px" => '15px'


// Intresting for fetch content from the document
title.textContent=> 'DOM Manipulation' it give visible as well as hide text content
title.innerHTML => 'DOM Manipulation' it give all text as well as html tags
title.innerText => 'DOM Manipulation' it give text only visible content 

here is the example
title.innerText =>'DOM Manipulationhello' // hello is in display :none so on screen it is not visible but using inner text we can fetch all value in browser console
title.innerText => 'DOM Manipulation' here it give this op because hello is in invisible
title.innerHTML => 'DOM Manipulation<span style="display: none;">hello</span>'

document.getElementsByClassName('heading') =>HTMLCollection [h1#title.heading, title: h1#title.heading]

// queryselector() it fetch first match id, class , tags while querySelectorAll fetch all matchning id,class and tags in console browser
document.querySelector('h2') => <h2>Lorem, ipsum dolor1.</h2>
 document.querySelector('h2')=> NodeList(3) [h2, h2, h2]
0
: 
h2
1
: 
h2
2
: 
h2
length
: 
3
[[Prototype]]
: 
NodeList

document.querySelector('input[type="password"]') => <input type="password>



document.querySelector('ul') // for select unorder list
const mylist=document.querySelector('ul') // store variable
const list_item=mylist.querySelector('li') // store list item
list_item.style.backgroundColor="green" // green bg
list_item.style.padding="15px" // 15px

// note Nodelist and HTMLCollection is not pure array

const tempList=document.querySelectorAll('li')
tempList => Nodelist
tempList[0].style.color='yellow' => 'yellow' // here define 0 th index because this is not pure array this is node list
 in forEach loop declare function without name this sis rule of forEach
tempList.forEach(function (l) {
   l.style.backgroundColor='yellow' 
}) => this apply on all element

const tempList=document.getElementsByClassName('list-item') => HtmlCollection
in htmlcollection not allow to use forEach
that is why convert in array using Array.from(tempList)
const lists=Array.from(tempList) ==> tthis is in array now use map and other
lists.forEach(function (l) {
   l.style.backgroundColor='green' 
}) => now it is allow iterate use forEach


======
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    
    <title>DOM learning</title>
    <style>
        .bg-black{
            background-color: #212121;
            color: #fff;
        }
    </style>
</head>
<body class="bg-black">
    <div >
        <h1  id="title" class="heading">DOM learning on Chai aur code <span style="display: none;">test text</span></h1>
        <h2>Lorem ipsum dolor sit.</h2>
        <h2>Lorem ipsum dolor sit.</h2>
        <h2>Lorem ipsum dolor sit.</h2>
        <p>Lorem ipsum dolor sit amet.</p>
        <input type="password" name="" id="">

        <ul>
            <li class="list-item">one</li>
            <li class="list-item">two</li>
            <li class="list-item">three</li>
            <li class="list-item">four</li>
        </ul>
    </div>
</body>
</html>

=================================
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM learning</title>
</head>
<body style="background-color: black; color: aliceblue;">
     <div class="parent">
        <div class="day">Monday</div>
        <div class="day">TuesDay</div>
        <div class="day">WednwsDay</div>
        <div class="day">Thursday</div>
     </div>
</body>
<script>
    const parent=document.querySelector('.parent')
    console.log(parent); // op=> div.parent
    console.log(parent.children); // op=> HTMLCollection(4) [div.day, div.day, div.day, div.day]
    console.log(parent.children[1].innerHTML);// op=> TuesDay
    // On HTMLCollection and Nodelist simple for loop can run
    for(let i=0;i<parent.children.length;i++){
        console.log(parent.children[i].innerHTML);
        
    } // op=> 
// Monday
// TuesDay
// WednwsDay
// Thursday
parent.children[1].style.color="orange"
console.log(parent.firstElementChild); // op=> 
// div.day
// 0 =              // Monday because firstElementChild
// 'Monday'
console.log(parent.lastElementChild); //op=>
// div.day
// 0 =
// 'Thursday' 
const dayOne=document.querySelector('.day')
console.log(dayOne); // op=>
// div.day
// 0 =
// 'Monday'


// for dom tree optimization we can use directslly so that tree nit whole traverse directally go on 
console.log(dayOne.parentElement); // op=> div.parent
console.log(dayOne.nextElementSibling); // op=> 
// div.day
// 0 =
// 'TuesDay' because 'Monday's sibling 'Tuesday'

// childNode give all nodes that how tree structure create Node Every Enter Create Node when you write new line see here Example
console.log("Nodes: ",parent.childNodes); // op=> 
// Nodes:  NodeList(9) [#text, div.day, #text, div.day, #text, div.day, #text, div.day, #text] see ttotal line node
 


</script>
</html>

// Three.html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dom ManiPulation</title>
</head>
<body style="background-color: black; color: aliceblue;">
    
</body>
<script>
    const div=document.createElement('div');
    console.log(div);// op=> div element create that store in div var
    const tagHeading=document.createElement('h1');
    console.log(tagHeading); // create h1 tag
    div.id="myId"
    div.className="main" // op => <div id=​"myId" class=​"main">​</div>​
    div.className=Math.random(); // => <div id="myId" class="0.11527402945820209"></div>
    div.id=Math.random()*10;// => <div id="myId" class="0.11527402945820209"></div>
    div.style.backgroundColor="green"
    div.style.padding="12px" // op=> <div id="1.8883792873789562" class="0.23184987037578197" style="background-color: green; padding: 12px;"></div> this op give in console but why not display on screen because currently it is in not attch with document
    
    // div.innerText="Chai aur Code" // op=> <div id="3.114630826143776" class="0.8845436010516178" style="background-color: green; padding: 12px;">Chai aur Code</div>
    // code optimization techniques for DOM
    // innerText it fetch value then override but setAttribute it directally create new not fetch and then change 
    // That is why use createTextNode for create in document then attach with div then body
    const addText=document.createTextNode("Chai aur Code" )
    div.appendChild(addText);
    document.body.appendChild(div) //==) now it is visible
    
</script>
</html>

=================
Four.html


