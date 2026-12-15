const message = "Hello from our Typescript File";
console.log(message);

// Basic Types in ts

//you add a type with a colon after the variable name
let digimonName: string = "Agumon";
let level: number = 3;
let isFavorite: boolean = true;

// level = "three"; Type string is not assignable to type number

// You get a red squiggly in VS Code and an error in the tsc --watch terminal 
// this is the whole point: the mistake is caught before the browser ever runs it

// Type Inference You don't always have to write the type. TS infers it from starting value
let partner = "Gabumon"; //typescript knows this is a string

// partner = 21; type Number is not assignable to type string 

const team: string[] = ["Agumon", "Gabumon", "Patamon"];
const levels: number[] = [1, 2, 3];

team.push("Callenmon");
// team.push(4); Argument of type 'number' is not assignable to parameter type 'string'

const upperTeam: string[] = team.map((name: string) => name.toUpperCase());
console.log(upperTeam);

// type any: turns off type checking for a variable

//avoid the any type, if you are tmepted to write it, it usually means you need a better type :)

let mystery: any = "hello";
mystery = 42;
// mystery.fly();



//----------------------- Part Two TypeScript Lecture------------------

//typing using parameters 

const double = (num: any) => {
    return num * 2;
}

console.log(double(4)); //8... JS quietly turned our "4" into a 4
// double(4);  
double("four"); //NaN not a number because it is a string trying to be multiplied


//Parameters are the only place TypeScript CAN'T guess, so always type them out
const tsDouble = (num: number) => {
    return num * 2;
}

tsDouble(4); //8 check outs
// tsDouble("4"); //Argument of type string is not assignable to parameter of type "number"

//----------Return Types------------------


//the type after the (parameter) is what the function *gives back*

const greet = (name: string): string => {
    return "Hello, " + name;
}


//if you write the return type, TypeScript checks you kept your promise
console.log(greet("Agumon"));

// const getLevel = (): number => {
//     return "Rookie";                     //type string is not assignable to type number
// }


const logDigimon = (name: string): void => {
    console.log("digimon: " + name);
}

logDigimon("Jacoozimon");

// -----------One-line arrow function--------------

//if the body is just one value, you can drop the { } and the return
const add = (numOne: number, numTwo: number) => numOne + numTwo; 

console.log(add(9, 10));


//----------Optional and Default Parameters--------------

//a ? after the parameter name makes a parameter *Optional*

const introduce = (name: string, nickname?: string) => {
    if(nickname){
        return name + ", also called " + nickname;
    }
    return name;
}

console.log(introduce("Val", "Valermon"));
console.log(introduce("Zionn"));


// A *Default Value* also makes it optional, and TypeScript infers the type from teh default
const powerUp = (power: number, boost: number = 10): number => power + boost;


console.log(powerUp(50)); //60
console.log(powerUp(50, 25)); //75


//---------- Union Types----------

// Sometimes a value be **One of a few types** . Use | , is read as or

let id: string | number;
id = 7;
id = "8";
// id = true; Type boolean is not assignable to type string | number

//With a union, TS only lets you do things that work for *EVERY* type in it

// property "toUpperCase" does not exist on type "number"

// const printId = (id: string | number): void => {
//     console.log(id.toUpperCase());
// }

//--------------Narrowing with typeof-----------------


//Check the type first with typeof and TS narrows it inside the if statement

const printId = (id: string | number): void => {
    if(typeof id === "string"){
        console.log(id.toUpperCase()); //here, id is a string
    } else{
        console.log(id.toFixed(1)); //here, id a s number
    }
}

printId("abc"); //"ABC"
printId(7); //7.0

//-------------Literal Types----------------

//A union can be made of exact *values*, not just types

let size: "small" | "medium" | "large";

size = "medium";
// size = "huge"; Type "huge" is not assignable to type "small", "medium", "large"

//perfect for things that can only have a few allowed values, like t-shirt sizes and french fry sizes

//----------Type------------------

type Level = "Fresh" | "In Training" | "Rookie" | "Champion" | "Ultimate" | "Mega";

const describe = (name: string, level: Level): string => name + " is a " + level + " Digimon";

console.log(describe("Agumon", "Rookie"));
// describe("Agumon", "rookie"); Argumeny of type "rookie" is not assignable to parameter of type "Level"

//that type rookie with a small r that would be a silent bug in JS. Herer it is caught.