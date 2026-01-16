function addTS(a: number, b: number): number {
  return a + b;
}

const TSresult = addTS(2, 4);

console.log(TSresult);

interface Learner {
  // Add an optional id property:
  id?: string;
  name: {
    first: string;
    last?: string;
    // Make last optional using "last?"
  };
  course: string;
  grades: number[];
}

const john: Learner = {
  name: {
    first: "John",
  },
  course: "Introduction to TypeScript",
  grades: [96, 88, 100, 94]
};

const lenny: Learner = {
    id: '13',
    name: {
        first: 'Len-Dawg',
        last: 'This guy'
    },
    course: 'SE',
    grades: [1, 2, 3, 4]
}

function logLearner(l: Learner) {
  console.log(
    `Learner ${l.name.first} ${l.name.last} is currently enrolled in ${l.course}.`
  );
}

logLearner(john);

logLearner(lenny);


let numsArr: number[] = [1, 2, 3, 4];
let nameArr: string[] = ["Asdf", "asdf"];
let learnArr: Array<{ name: string }> = [];
let anyArr: any[] = ['at', 13, true];
let interArr: Learner[] = [john, lenny]

// Tuples: list of finite length and of specific data types
let newTuple: [string, boolean, number] = ['Dylan', false, 13];

type CarYear = number;
type CarType = string;
type CarModel = string;
type Car = {
    year?: CarYear,
    type: CarType,
    model: CarModel
}

const myCar: Car = {
    year: 2007,
    type: 'Honda',
    model: 'Civic'
}

// literal typing
let myGreet: "Hello, World" = 'Hello, World';

// Enumerate/ UNIONS!!
type Ranking = 1 | 2 | 3 | 4 | 5;
type SatisfactionLevel = 'Unsatisfied' | 'Neutral' | "Satisfied";

function getLength(obj: string | string[]):number{
    return obj.length
}

console.log(getLength(["1", "2", "three"]))

function lastItem<T, A>(item: T, item2: A): T{
    return item
}

lastItem("lkj", "string")

let userRank: Ranking = 5;
let userHappiness: SatisfactionLevel = "Neutral";


let current: number | string = "!2"

// Function type expression - expression explicitly typed, can be used to as parameter type checking for callback
type StringToNumber = (a: string) => number;

function takesAnotherFunction(fn: StringToNumber){
    const num = fn("somestring")
    console.log(num);
    const mathIsValid = num / 2 + 3 * 10;
    return mathIsValid
}
takesAnotherFunction(numberChange)

function numberChange(a:string):number{

    return 0 
}