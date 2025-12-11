
// 1.1 Passing a function as an argument
// -------------------------------------------------
// 
// function displayGreeting(displayname){
//     console.log("hello");
//     displayname();
//     console.log("good morning");
    
// }
// displayGreeting(function(){
//     console.log("rahul");
    
// });
// ==========================================================
// 1.2 Passing a function name as an argument

// function displayGreeting(displayname){
//     console.log("hello");
// displayname()
// console.log("goodmorning");
    
// }
// function displayrahul(){
//     console.log("Rahul");
    
// }
// displayGreeting(displayrahul)
// ======================================================
// 1.3 Passing a function expression as an argument

// function displayGreeting(displayName) {
//     console.log("Hello");
//     displayName();
//     console.log("Good Morning!");
//   }
//   let displayRam = function() {
//     console.log("Ram");
//   };
//   displayGreeting(displayRam);

//   ====================================================
                //  2. Schedulers
//  ===========================================================
// method
// setInterval()
// clearInterval()
// setTimeout()
// clearTimeout(), 
// --------------------------------
// 1.setInterval()

// let counter = 0;
// setInterval(function() {
//   console.log(counter);
//   counter = counter+1;
// }, 1000);
// --------------------------------------
// 2. clearInterval()
// let counter = 0;setTimeout()
// let uniqueId = setInterval(function() {
//   console.log(counter);
//   counter = counter+1;
// }, 1000);

// clearInterval(uniqueId);
// ----------------------------------------
// 3.setTimeout()


// let counter = 0;
// setTimeout(function() {
//   console.log(counter);
//   counter = counter + 1;
// }, 1000);

// -------------------------------------------------

let counter = 0;
let uniqueId = setTimeout(function() {
  console.log(counter);
  counter = counter+1;
}, 1000);

clearTimeout(uniqueId);





























































