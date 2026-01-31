// // Task-1
// // Access the golden rod color value in output.

// // const colors = {
// //     red: "#ff0000",
// //     green: "#00ff00",
// //     blue: "#0000ff",
// //     "golden rod": '#daa520'
// // };
// const colors ={
//     red: "#ff0000",
//     green: "#00ff00",
//     "golden rod": "#daa520",
// }
// console.log(colors["golden rod"]);


// // Task-2
// // For this object below add a property named passenger capacity with value 5

// // const car = {
// //     make: "Toyota",
// //     model: "Corolla",
// //     year: 2020
// // };

// const car = {
//     make: "Toyota",
//     model: "Corolla",
//     year: 2020,
//     passenger: 5,
// }
// console.log(car);


// // Task-3
// // Display the physics marks as output.

// // const student = {
// //     name: "Hamim Sakep",
// //     id: 5421,
// //     physics: {
// //         subject: "HSC Physics",
// //         author: "Shahjahan Tapan",
// //         marks: 30
// //     }
// // };
// const student ={
//     name: "Hamim sakep", 
//     id: 5321,
//     physics: {
//         subject: "Hsc physics",
//         another: "Shajahan Tapan", 
//         mark: 30,
//     }
// }
// console.log(student.physics.mark)

// Task-4
// Count the number of properties.

// Input:
// let student = {
//     name: 'Ariana Grande',
//     age: 21,
//     city: 'Gaibandha',
//     isStudent: true
// };
// Output:
// *******************
// let students = {
//     name: "Ariyan Gradn",
//     age: 21,
//     city: "Gaibanha",
//     isStudent: true,
//     id: 3421,
// }
// const key= Object.keys(students).length;
// console.log(key)
// *******************************
// Task-5 (Hard)
// Loop through an object and print the key-value pairs with their types

// Input:
// let myObject = {
// name: 'John Doe',
// age: 25,
// city: 'Example City',
// isStudent: true
// };
// Output:
// key: name | type:  string
// key: age | type:  number
// key: city | type:  string
// key: isStudent | type:  boolean
// *******************************
let myObject={
    name: "Rafi",
    age: 30,
    city: "citng city",
    isStudent: true,
}
let info= Object.keys(myObject);
console.log(info)
let valu= Object.values(myObject);
console.log(valu)
for(info in myObject){
    console.log("key:", info, "|", "type:", typeof myObject[info])
}