// module 16-1
// const school = "Charlakshya Union highe school";
// const primarySchool = 'Charlakshya Union highe school';
// const college = `Charlakshya Union highe school`;
// const university = new String('Charlakshya Union highe school');

// console.log(typeof university);

// module 16-2
// const frinds = "Jamal kamal salam talam";
// const frind = "Jamal Kamal salam talam";

// if(frind.toLocaleLowerCase() === frinds.toLocaleLowerCase()){
//     console.log("Both are same");
// }
// else{
//     console.log("Both are not same Try again");
// }

// const drink = "Water"
// const liquet = "Water   "

// if(drink.trim() === liquet.trim()){
//     console.log("Same");
// }
// else{
//     console.log("NOt same");
// }

// task-3

const rafi = "Didarul Alam Rafi";

const part = rafi.slice(4, 7);
console.log(part);

const text = 'I am a Very Good Student';
const single =text.split(' ')
console.log(single);

const friday = "Morning, Evening, Afternoon, noon"
console.log(friday.split(", "))

const day = [ 'Morning', 'Evening', 'Afternoon', 'noon' ];
console.log(day.join(""));
console.log(day.join(" + "));
console.log(day.join(" | "));