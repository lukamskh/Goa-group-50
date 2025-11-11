
let colors = ["red", "green", "blue"];

let firstColor, secondColor = colors;

const user = {
   name1: "Luka",
   age: 15,
   country: "Georgia"
};

let { name1, country } = user;

console.log(name1);  
console.log(country); 

let person = {
  name2: "Nini",
  age2: 28
};


let { name2, age2 = "Unknown" } = person;

console.log(name2);   
console.log(age2);
console.log(country);

const user2 = {
  name3: "Giorgi",
  age3: 25
};

printUser(user2);