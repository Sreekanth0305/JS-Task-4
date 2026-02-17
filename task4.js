//LEVEL 1 – Loop Practice
//Task 1 – for...of (String)

let word = "developer";
let count = 0;
let vowels = "aeiou";

for (let c of word) {
    console.log(c);
}

for (let c of word) {
    count++;
}
console.log("Fullcount:" +count);

for (let c of word) {
    if (vowels.includes(c)) {
        console.log(c);
    }
}

//Task 2 – for...of (Array)

let skills = ["HTML","CSS","JavaScript","React"];

let total1 = 0;

for (let course of skills) {
    console.log(course);
    total1++;
}
console.log("I know " + skills[0]);
console.log("Total skills:", total1);

//Task 3 – for...in (Object)

let employee = {
    name: "Arun",
    role: "Tester",
    salary: 30000,
    experience: "2 years"
}

for (let details in employee) {
    console.log(details);
}

for (let details in employee) {
    console.log(employee[details]);
}

for (let details in employee) {
     console.log(`${details} : ${employee[details]}`)
    break;
}

//LEVEL 2 – Function Practice
//Task 4 – Simple Function

function table(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
table(5);

//Task 5 – Return Keyword

function square(num) {
    return num * num;
}
let power = square(5);
console.log(power);

//Task 6 – Default Parameter

function register(name, department, role = "Developer") {
    console.log(name, department, role);
}

register("Ram", "HR", "Admin");
register("Sita", "IT");

//LEVEL 3 – Scope + Hoisting
//Task 7 – Scope Prediction

function checkScope() {
    if (true) {
        var a = 100;
        let b = 200;
    }
    console.log(a); 
    //console.log(b); 
}
checkScope();

//What will print and What error occurs and Why?
//It will print as 100 and Reference Error.
//It occurs Reference Error.
//var is global-scoped it accessible both inside and outside of if and let is block-scoped it will accessible only inside of if.

//Task 8 – Hoisting

console.log(x);
var x = 10;

//console.log(y);
//let y = 20;

//Explain difference.
//var is using before hoisting means it will be return as undefined.
//let is block scope and it is not accept for before hoisting then it will be return as Reference Error. 

//LEVEL 4 – Function Types
//Task 9 – Named Function

function greet(name) {
    console.log(`Welcome ${name}`);
}
greet("sree");

//Task 10 – Anonymous Function

let AF = function(a, b) {
    return a + b;
}
console.log(AF(25, 70));

//Task 11 – Arrow Function

let AF1 = (a, b) => a - b;

console.log(AF1(20, 30));

//LEVEL 5 – Callback & Higher Order
//Task 12 – Callback

function calculate(operation, a, b) {
    return operation(a, b);
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}
console.log(calculate(add, 10, 15));
console.log(calculate(subtract, 25, 15));

//LEVEL 6 – Currying
//Task 13

function total(a) {
    return function(b) {
        return function(c) {
            console.log( a + b + c);
        }
    }
}

total(5)(10)(15)

//LEVEL 7 – Generator
//Task 14 – Reward Generator

function* reward() {
    yield "Level 1 Completed";
    yield "Level 2 Completed";
    yield "Level 3 Completed";
    yield "Team Winner";
}
let RG = reward();

//Using .next()

console.log(RG.next());
console.log(RG.next());
console.log(RG.next());
console.log(RG.next());
console.log(RG.next());

// Using for...of
for (let RG1 of reward()) {
    console.log(RG1);
}

//FINAL TEAM CHALLENGE
//Build small system using ONLY above concepts:

// Object → Team Details

let team = {
    captain: "rhoit",
    players: 11,
    tournament: "ipl",
    score: 180
};

for (let key in team) {
    console.log(`${key} : ${team[key]}`);
}

function GT(captain) {
    console.log("hit man " + captain);
}
GT(team.captain);

let addScore = (a, b) => a + b;

function calculate(operation, a, b) {
    return operation(a, b);
}
let newScore = calculate(addScore, team.score, 10);
console.log("Updated Score:", newScore);

function registerMember(captain, role = "batter") {
    console.log(captain + " - " + role);
}

registerMember("virat");
registerMember("axar", "bowler");


function bonus(a) {
    return function(b) {
        return function(c) {
            console.log("total bonus : " + (a + b + c));
        }
    }
}

bonus(10)(20)(30)

function* RS() {
    yield "Level 1 Completed";
    yield "Level 2 Completed";
    yield "Level 3 Completed";
    yield "Team Winner";
}
for (let reward of RS()) {
    console.log(reward);
}

