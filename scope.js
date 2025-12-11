// output will come- 10,20,10,and b is not difine 

// let a=5;

// function myfunc(){
//     a=10;
//     let b=20;
//     console.log(a);
//     console.log(b);
    
// }
// myfunc();
// console.log(a);
// console.log(b);
// =============================

// output will come-50,100
// let x=100;

// function show(){
//     let x=50;
//     console.log(x);
// }
// show();
// console.log(x);
// ================================

// outpul will come-10
// let x=5;
// function update(){
//     x=10
// }
// update();
// console.log(x);
// =====================================
// output will come-2,1

// let x=1;
// if(true){
//     let x=2;
//     console.log(x);
// }
// console.log(x);
// ===============================
// answer- error

// function test (){
//     console.log(a);
//     let a=10;
// }
// test();
// ==========================================
// outpu- 1 2 3
//        1
//        1
//        and b is not define
// let a=1;
// function outer (){
//     let b=2;

//     function inner(){
//         let c=3;
//         console.log(a,b,c);
//     }
//     inner();
//     console.log(a);
   

// }
// outer();
// console.log(a);
// console.log(b);
// =============================================
// out-20 10
// let x=10;
// {
//     let x=20;
//     console.log(x);
// }
// console.log(x);
// ======================================
// out- 50;
//  function setvar(){
//   y=50;

// }
// setvar();
// console.log(y);
// =============================
// out-2
// let count=0;
// function increment(){
//     count ++;
// }
// function show(){
//     console.log(count);
// }
// increment();
// increment();
// show();
// ===============================
// out-2 2 1

// var a=1;
// function test(){
//     if (true){
//         var a=2;
//         console.log(a);
//     }
//     console.log(a);
// }
// test();
// console.log(a);
// ===============================
// out put 3,2,1
// let x=1;
// function  first(){
//     let x=2;
//     function second(){
//         let x= 3;
//         console.log(x);
//     }
//     second();
//     console.log(x);
// }
// first();
// console.log(x);
// =====================================

// let num =10;
// let trafficLightColor="Red";

// switch(trafficLightColor){
//     case "Red":
//         if(num>0 && num<15){
//             console.log("stop");
//         }else{
//             console.log("invalid input");
//         }
//         break;

//         case "yello":
//             if(num>15 && num <20){
//                 console.log("Get ready to go");
//             }else{
//                 console.log("invalid input")
//             }
//             break;

//             case "green":
//                 if(num>20 && num<30){
//                     console.log("go");
//                 }else{
//                     console.log("invalid input")
//                 }
//                 break;

//                 default:
//                     console.log("invalid input");

// }
// ==============================================================
// Globle Scope
//1. let nam="Alice";
// function greet(){
//     console.log(nam);
// }
// greet();
// ===========================
// 2.
//  var number=100;
//  function show(){
//     var number=50;
//     console.log(number);
//  }
//  show();
//  console.log(number);
// ===============================
// 3.
// let c=0;
// function incease(){
//     c+=1;
// }
// incease();
// incease();
// console.log(c);
// =================================
