"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTS(a, b) {
  return a + b;
}
const TSresult = addTS(2, 4);
console.log(TSresult);
const john = {
  name: {
    first: "John",
  },
  course: "Introduction to TypeScript",
  grades: [96, 88, 100, 94],
};
const lenny = {
  id: "13",
  name: {
    first: "Len-Dawg",
    last: "This guy",
  },
  course: "SE",
  grades: [1, 2, 3, 4],
};
function logLearner(l) {
  console.log(
    `Learner ${l.name.first} ${l.name.last} is currently enrolled in ${l.course}.`
  );
}
logLearner(john);
logLearner(lenny);
let numsArr = [1, 2, 3, 4];
let nameArr = ["Asdf", "asdf"];
let learnArr = [];
let anyArr = ["at", 13, true];
let interArr = [john, lenny];
// Tuples: list of finite length and of specific data types
let newTuple = ["Dylan", false, 13];
const myCar = {
  year: 2007,
  type: "Honda",
  model: "Civic",
};
// literal typing
let myGreet = "Hello, World";
function getLength(obj) {
  return obj.length;
}
console.log(getLength(["1", "2", "three"]));
function lastItem(item, item2) {
  return item;
}
lastItem("lkj", "string");
let userRank = 5;
let userHappiness = "Neutral";
let current = "!2";
function takesAnotherFunction(fn) {
  const num = fn("somestring");
  console.log(num);
  const mathIsValid = num / 2 + 3 * 10;
  return mathIsValid;
}
takesAnotherFunction(numberChange);
function numberChange(a) {
  return 0;
}
//# sourceMappingURL=script.js.map
