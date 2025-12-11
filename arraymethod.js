// 1:-.push()
// let arr=[1,2,3,4];
//  arr.push(5);
// console.log(arr);
// ==================================

// 2:- pop()
// let arr=[1,2,3,4,5];
// arr.pop();
// console.log(arr);
// ===================================

// 3:-shift
// let arr=[1,2,3,4,5];
// arr.shift();
// console.log(arr);
// =======================================

// 4:-unshift()
// let arr=[1,2,3,4,5];
// arr.unshift(0);
// console.log(arr);
// ============================================

// 5:-indexOf()
// let arr=["apple", "ball" ,"cat"];
// let position=arr.indexOf("apple");
// console.log(position);
// ========================================
// 6:-join
// let arr=["h","e","l","l","o"];
// let join =arr.join("");
// console.log(join);
// ======================================
// 7:-concat()
// let arr1=[1,2,3,4];
// let arr2=[5,6,7];
// let marge=arr1.concat(arr2);
// console.log(marge);
// ================================
// 8:-reverse()
// let arr=[1,2,3,4,5];
// arr.reverse();
// console.log(arr);
// ===================================

// 9:-sort()
// let arr= [1,100,2,22,3,4,6];
// arr.sort(function(a,b){
//     return a-b;

// })
// console.log(arr);
// ==================================/

// 10:-slice()
// let arr=[1,2,6,4,5];
// let v=arr.slice(0,4);
// console.log(v);
// console.log(arr)
// =======================================
// Use splice() to remove 2 elements from the middle of an array.

// Use splice() to add two new elements at index 2.

// 11-splice()
// let arr = [1,2,6,4,5];
// let a = arr.splice(2,3);
// console.log(a);
// console.log(arr);

// =================================================

// 12:-length
// let arr=[1,2,3 ,4];
// console.log(arr.length)
// =====================================let arr=[1,2,3];

// 13.forEach()
// // Runs a function for each element
// let arr=[1,2,3];
// arr.forEach(function(arr){
//     console.log(arr*2);
// })
// ========================================
// 14.map()
// Returns a new array by applying a function.

// let arr=[1,2,3];
// let doubled=arr.map(x=>x*2);
// console.log(doubled);
// ===================================

// 15.filter()
// Returns elements that match a condition
// let arr=[1,2,3,4];
// let even =arr.filter(n=>n%2==0);
// console.log(even);

// without errow function 
// let numbers = [1, 2, 3, 4, 5, 6];

// let result = numbers.filter(function(num) {
//     return num % 2 === 0;
// });
// console.log(result); // [2, 4, 6]


// ====================================================
//  16. includes()
// let arr=[1,2,3,4];
// let number=arr.includes(1);
// console.log(number);
// =======================================
// 17. reduce()
// let arr=[1,2,3];
// let sum=arr.reduce((total , n)=>total+n, 0);
// console.log(sum);
// // ===========================================================
// 18.Delete
// let person={name:"jyoti",age:25};
// delete person.age;
// console.log(person);
// ==============================
// 19. flat method
// let arr=[1,2, [3,4, [5,6,[7,8,[9,10,[11,12]]]]]];
// let flatOnce = arr.flat(1);
// console.log(flatOnce);

// let flattwice = arr.flat(2);
// console.log(flattwice);

// let flatThree = arr. flat(6);
// console.log(flatThree);
// ==========================================
// 20.
// let arr=[1,2,3,4,5,6,2,4,,8,4];
// let even =arr.filter(arr=>arr%2==0);
// let doubled=even.map(even=>even*2);
// console.log(dub)
// =============================================
// 21 set 
// remove duplicate
// let arr=[1,2,2,3,4,4,5];
// let a=[...new Set(arr)];
// console.log(a);
// ==============================================

// 22. reduceRight()
// let numbers = [1, 2, 3, 4];

// let result = numbers.reduceRight((acc, curr) => acc + curr);

// console.log(result); 
// Output: 10  (4+3+2+1)
// --------------------------------------------
// 23.find()
// let arr=[1,22,23,40,1,2,15];
// let a=arr.find(x=> x > 15);
// console.log(a)
// -----------------------------------------------
// 24.findIndex()
// fars elminte index number print karna jo condition se match hota hai othervice -1
// let arr=[1,20,30,35,40]
// let a=arr.findIndex(x=>x>15)
// let a=arr.findIndex(x=>x>50)
// console.log(a);
// -------------------------------------------------------------------------------
// 25.every()

// let arr=[2,4,6,8];
// let a=arr.every(x=>x%2===0);
// console.log(a);
// ------------------------------------------------------------
// 26.some()
// let arr=[1,2,3,5,7]
// let a=arr.some(x=>x%2==0)
// console.log(a);
// ------------------------------------------------------------
// 27.toString()
// let arr=[1,2,3];
// let a=arr.toString();
// console.log(a);
// ---------------------------------------------------
// 28.fill()
// let arr = [1,2,3,4,5];

// arr.fill(0, 1, 4);
// console.log(arr);


// -----------------------------------------
// let words = ["Hello", "World", "JS"];

// let result = words.reduceRight((acc, curr) => acc + " " + curr);

// console.log(result);
// Output: "JS World Hello"



// 2.Array hai [10, 20, 30, 40, 50]. Har element ka half value nikaalo.
// let arr=[10,20,30,40,50,];
//     let haf=arr.map(arr=>arr/2) ;
//     console.log(haf)
// ====================================================
// 3 Ek array hai [1, 2, 3, 4, 5]. Check karo kya koi bhi number even hai?
// let arr=[1,2,3,4,5];
// let even=arr.filter(even=>even%2==0);
// console.log(even);
// ================================================
// 4.Array hai ['dog', 'cat', 'bat', 'cow'].
//  Find karo pehla word jo 'c' se start hota ho.
// let arr=['dog','cat','bat','cow'];
// let box=[];
// let index=0;
// for(let i=0; i<arr.length; i++){
//     if(arr[i].charAt()=="c"){
//         box[index]=arr[i];
//         index++;
//     }
// }
// console.log(box);
// ================================================================
// 5. Ek array hai [1, 2, 3, 4]. Sab numbers ka total sum nikaalo.
// let arr=[1,2,3,4];
// let sum=arr.reduce((total , n)=>total+n);
// console.log(sum);

// =========================================================
//           BY USING METHOD QUESTION SOLVING
// // ==========================================================
// 1. push
// let arr=[1,2,3,4];
// arr.push(5)
// console.log(arr)

// ---------------------------------------------
// 2. pop
// first remove last then print that number
// let arr=[1,2,3,45]
// let s=arr.pop()
// console.log(s)
// ----------------------------------------------
// 3. remove first index value and print only that number

// let arr=[1,2,3,4];

// let a=arr.shift();
// console.log(a)
// -----------------------------------------
// let arr=[1,2,3,4]
// arr.unshift(10,15)
// console.log(arr)
// ---------------------------------------

// let arr=[1,2,3,4,5,6];
// let a=arr.slice(2,5)
// console.log(a)
// ------------------------------

// let arr=[1,2,3,4,5,6];
// let a=arr.splice(2,2)
// console.log(a)
// ----------------------------------------

// let arr=[1,2,3,4,5,6];
// arr.forEach(function(arr){
//     console.log(arr+2)
// })

// --------------------------------
// let arr=[1,2,3,4,5];
// let a=arr.map(x=>x**2);
// console.log(a);
// ----------------------------------
// o number ko print karo ji 15 se bada hai 
// let arr=[5,10,15,20,25,30];
// let a=arr.filter(x=>x>15);
// console.log(a)
// -----------------------------
// let arr=[1,2,3,4];
// let a=arr.reduce((a,b)=>a*b)
// console.log(a)
// ---------------------------------
// print karo ek number jo 15 se bada ho 
// let arr=[1,22,23,40,1,2,15];
// let a=arr.find(x=> x > 15);
// console.log(a)

// -------------------------------------
// 👉 Ek array [10,20,30,40] me pehle element ka index find kijiye jo 25 se
// let arr=[1,20,30,35,40]
// let a=arr.findIndex(x=>x>15)
// console.log(a);

// ------------------------------------------------------------------------

// let arr=[2,4,6,8];
// let a=arr.every(x=>x%2===0);
// console.log(a);


// ================================================================

// 🟢 Ways to Create Arrays in JavaScript
// ========================================================
// 1. Array Literal (Most Common)

// let numbers = [1, 2, 3, 4, 5];
// console.log(numbers);

// -------------------------------------------------
// 2.new Array()
// let fruits = new Array("Apple", "Banana", "Mango");
// console.log(fruits);

// ------------------------------------------------------------
// 3.Array.of()
// let arr = Array.of(10, 20, 30);
// console.log(arr); 

// ------------------------------------
// 4. Array.from()
// let str = "hello";
// let letters = Array.from(str);
// console.log(letters); 

// ----------------------------------------
// 5.split()
// let text = "apple,banana,mango";
// let arr = text.split(",");
// console.log(arr); 

// ------------------------------------------
// 6. Using Spread Operator (...)
// let arr1 = [1, 2];
// let arr2 = [...arr1, 3, 4];
// console.log(arr2); 

// also work with string
// let arr = [..."hello"];
// console.log(arr); 
// ------------------------------------------
















































































































































































