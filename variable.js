
// LET   
// REASSIGN ALLOWED 
// let a=20;
// a=30;
// console.log(a)
// ---------------------------------
// ❌ Redeclare not allowed
// let a=10;
// let a=30;
// ----------------------------------
// ✅ Block scope

// let x=5;
// {
//     let x=10;
//     console.log(x);
// }
// console.log(x)

// -------------------------------------------
// ❗ TDZ (Temporal Dead Zone)

//    console.log(b);
//    let b=10;
// ==============================================
// CONST

// ❌ Cannot reassign
// const a=40;
// a=50;
// console.log(a);

// ----------------------------------------------------

// ❌ Cannot redeclare
// const a=40;
// const a=50;

// -----------------------------------
// ⚠️ BUT object values CAN change

// const obj = {name: "Jyoti"};
// obj.name = "Mahant";  // allowed!
// console.log(obj)
// ===========================================
// VAR

// ✅ Reassign allowed
// var a=100;
// a=200;
// console.log(a);

// ----------------------------------------
// ✅ Redeclare allowed
// var a=100;
// var a=200;
// console.log(a);

// -----------------------------------------------
// ❗ Function scope

// if (true) {
//     var y = 50;
// }
// console.log(y);
// ---------------------------------------
// var Hoisting
// console.log(p);  // undefined (no error)
// var p = 10;
// ======================================
// const a;
// a=100;
// console.log(a);

// let a;
// a=100;
// console.log(a);

// ===========================================
// NAN

// console.log(Number("32a"));
// console.log(Number("hhha"));
// console.log(Number(" "));
// console.log(Number("1234"));












