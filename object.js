//               OBJECT METHOD
// 1.Object.assign
// obj={
//     name:"jyoti",
//     class:"12th",

// }
// obje={
//     age:21,

// }
// Object.assign(obje,obj)
// console.log(obje);
// ------------------------------------ 

// obj={
//     a:2,
//     b:3,
//     c:4,
// }
// obje={
//     d:5,
//     e:6,
// }
// let a={...obj,...obje,...{l:9}}
// console.log(a);
// ----------------------------------------
// COVERT IN A ARRAY
// 2. Object.entries
// let person={
//     firstname:"jyoti",
//     lastname:"mahant",
//     age:21,
//     eyecolor:"broun",
// };
// let text=Object.entries(person)
// console.log(text);
// ------------------------------------------
// convert  array in a object
// 3. object.fromEntries()
// const fruits=[
//     ["apple",300],
//     ["pears",900],
//     ["banana",500],
// ];
// const myobj=Object.fromEntries(fruits)
// console.log(myobj);
// ---------------------------------------------------
// print values
// 4.object.values
// let person={
//     name:"jyoti",
//     age:21,
//     class:12,
// }
// let text=Object.values(person);
// console.log(text);
// ----------------------------------------------------
// 5.freeze method
// we cant chage value
// const obj = { name: "Navgurukul" };
// Object.freeze(obj);
// obj.name = "Changed"; 
// delete obj.name;
// obj.class=12;
// console.log(obj);
// --------------------------------------------
// we cant add delete but we can update
// 6. Object.seal()
// const obj={
//         name:"jyoti",
//         age:21,
// }
// Object.seal(obj);
// obj.age=22;
// obj.class=12;
// console.log(obj)
// ----------------------------------------
// Naya object banata hai aur dusre object ko prototype set karta hai.
// 7. Object.create()
// let animal={
//         type:"mammal",
// }
// let dog=Object.create(animal)
// dog.name="tommy";
// console.log(dog);
// -------------------------------------------
// it is checking propery present or not in a object
// 8. Object.hasOwnproperty()
// const car = { brand: "Tata", model: "Nexon" };
// console.log(car.hasOwnProperty("brand")); 
// console.log(car.hasOwnProperty("color")); 
// ----------------------------------------------------

// -------------------------------------
// 5.object.groupby

// const fruits = [
//         { name: "apples", quantity: 300 },
//         { name: "bananas", quantity: 500 },
//         { name: "oranges", quantity: 200 },
//         { name: "kiwi", quantity: 150 }
//       ];
      
//       function myCallback(fruit) {
//         if (fruit.quantity > 200) {
//           return "ok";
//         } else {
//           return "low";
//         }
//       }
      
//       function groupBy(array, callback) {
//         let result = {}; 
      
//         for (let item of array) {
//           let key = callback(item); 
      

//           if (!result[key]) {
//             result[key] = [];
//           }
     
//           result[key].push(item);
//         }
      
//         return result;
//       }
      
//       const result = groupBy(fruits, myCallback);
//       console.log(result);
      
// --------------------------------------------------


// -------------------------------------------------
// 1:-Create an object named book with properties:
// let book={
//     title:"javascript",
//     author:"Bob steve",
//     pages:150,
// }
// console.log(book);
// ==================================================
// 2:-Create an object named book with properties:
// let book={
 
//     title:"javascript",
//     author:"Bob steve",
//     pages:150,
// }
// console.log(book.author);
// ==========================================

// 3:-Add a new property called publisher with the value "OpenAI Press" to the book object.

// let book={
 
//         title:"javascript",
//         author:"Bob steve",
//         pages:150,
//     }
//     book .publisher="OpenAI Press";
//     console.log(book);
// ==================================================

// 4:-Update the pages property to 200.

// let book={
 
//             title:"javascript",
//             author:"Bob steve",
//             pages:150,
//         }
//         book.pages=200;
//         console.log(book);

// ==============================================

// 5:-Delete the publisher property from the book object.


// let book={
 
//             title:"javascript",
//             author:"Bob steve",
//             pages:150,
//         }
//         book .publisher="OpenAI Press";
//         delete book.publisher ,
//         console.log(book);

// ======================================================

// 6:-Check if the title property exists in the book object (print true/false).

//   let book={  
 
//                 title:"javascript",
//                 author:"Bob steve",
//                 pages:150,
//             }
//          if("title" in book){
//             console.log("true");
//          }else{
//             console.log("false");
//          }
// =========================================================

// 7:-Loop through the book object and print all keys.
// let book={
 
//                 title:"javascript",
//                 author:"Bob steve",
//                 pages:150,
//             }
            
//             console.log(Object.keys(book));
// ==========================================================

// 8:-Loop through the book object and print all values.

// let book={
 
//                     title:"javascript",
//                     author:"Bob steve",
//                     pages:150,
//                 }
                
//                 console.log(Object.values(book));
// ================================================================

// 9:-Create an empty object called car. Then add properties:

// let book={

// }
// book.brand="Toyota";
// book.model="Corolla";
// console.log(book);

// =======================================================


// 10:-Write a function that takes an object as an argument and prints all its keys and values.
// function temp(a){
// for(let key in a ){

// }
// console.log(student);
// }
// let student={
// name:"jyoti",
// class:12,
// age:20,
// }
// temp(student)
// ==================================================
// let arr=[2,2,1,3,4,3,5];
// let obj={};
// for(let i=0;i<arr.length;i++){

//     if(obj[arr[i]]==1){
//         obj[arr[i]]++;
//     }else{
//         obj[arr[i]]=1;
//     }
// }
// console.log(obj);
// ===========================
// let arr=[1, 2 ,3 ,4 ,5];
// console.log(typeof arr);
// ======================================
// SUB OBJECT
//  let obj ={
// name:"jyoti",
// adress:{city:"korba"}
// }
// obj.adress="jashpur"
// obj .class=12
// delete obj.name;
// console.log(Object.values(obj));
// ===========================================
// SUB OBJECT
// let company={
//     employment:[
//         {name:"hasian",age:20},
//         {name:"laxmi",age:18},
//         {name:"tarun",age:21},
//         {name:"aakash",age:22}
//     ]
// }
// console.log(company);
// ====================================
// function temp (a){
// for(let key in a){

// }

// console.log(a);
// }
// let student={
//     name:"j",
//     age:2,
//     class:1,

// }

// temp(student)
// ===============================
// let obj={
//     name:"jyoti",
//     class:12,
//     adress:"korba",
// }
// obj.name="laxmi";
// Object.freeze(obj)
// obj.name="Hasina"
// console.log(obj)
// ==================================
// let obj={
//     name:"jyoti",
//     class:12,
//     adress:"korba",
//     phone:1212345,
// }
// console.log("name",obj.name);
// ============================================

// 1 How to print the first object from the array?
// let userDetails=[
//     {
//         name:"Chanchala",
//         age:22,
//         state:"Delhi",
//     },
//     {
//         name:"Reeti",
//         age:20,
//         state:"Mumbaii",
//     },
    
//     {
//        name:"Ram",
//        age:50,
//        state:"UP",
//     }
// ]
// console.log(userDetails[0])
// =================================
// 2 How to print the name of the first user?
// let userDetails=[
//     {
//         name:"Chanchala",
//         age:22,
//         state:"Delhi",
//     },
//     {
//         name:"Reeti",
//         age:20,
//         state:"Mumbaii",
//     },
    
//     {
//        name:"Ram",
//        age:50,
//        state:"UP",
//     }
// ]
// console.log(userDetails[0].name)
// ===========================================
// 3.How to print the name of the second user?
// let userDetails=[
//     {
//         name:"Chanchala",
//         age:22,
//         state:"Delhi",
//     },
//     {
//         name:"Reeti",
//         age:20,
//         state:"Mumbaii",
//     },
    
//     {
//        name:"Ram",
//        age:50,
//        state:"UP",
//     }
// ]
// console.log(userDetails[1].name)
// ==============================================
// 4. How can you change Ram's age to 55
// let userDetails=[
//     {
//         name:"Chanchala",
//         age:22,
//         state:"Delhi",
//     },
//     {
//         name:"Reeti",
//         age:20,
//         state:"Mumbaii",
//     },
    
//     {
//        name:"Ram",
//        age:50,
//        state:"UP",
//     }
// ]
// userDetails[2].age=55;
// console.log(userDetails[2])
// =========================================
// 5.How to get the total number of users?
// let userDetails=[
//         {
//             name:"Chanchala",
//             age:22,
//             state:"Delhi",
//         },
//         {
//             name:"Reeti",
//             age:20,
//             state:"Mumbaii",
//         },
        
//         {
//            name:"Ram",
//            age:50,
//            state:"UP",
//         }
//     ]
//     console.log(userDetails.length)
// ==================================================
// 6.How to add a new user to the array?
//  let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:20,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ];
//         let newuser={
//             name:"jyoti",
//             age:19,
//             state:"chhatisgirh",
//         }
//         userDetails.push(newuser)

//         console.log(userDetails)
// ===================================================
// 7 How to loop through the array and print all user names?
//  let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:20,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ]
//       for(let i=0; i<userDetails.length; i++){
//         console.log(userDetails[i].name)
//       }
// ========================================================
// 8 How to print only users whose age is above 21?

//  let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:20,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ]
//         let above21=userDetails.filter(function(user){
//             return user.age>21;
//         })
//         console.log(above21)
// =======================================================
// 9 How to check if a user from 'Delhi' exists in the array?
// let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:20,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ]
//         let isDelhiuser=userDetails.some(function(user){
//             return user.state==="Delhi";
//         })
//         console.log(isDelhiuser)
// ===============================================================
// 10 How to get an array of just user names
// let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:20,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ]
//         let username=userDetails.map(function(user){
//             return user.name;
//         })
//         console.log(username)
        // ======================================================
        // 11 pint all user name
        // let userDetails=[
        //     {
        //         name:"chanchala",
        //         age:22,
        //         state:"delhi",

        //     },
        //     {
        //         name:"reeti",
        //         age:20,
        //         state:"mumbaii",
        //     },
        //     {
        //         name:"ram",
        //         age:50,
        //         state:"up",
        //     }
        // ]
        // for(let i=0;i<userDetails.length; i++){
        //     console.log(userDetails[i].name);
        // }

        // ====================================================
        // 12.Update the user's state from "Delhi" to "Bangalore" in the object.
        // let userDetails=[
        //     {
        //         name:"Chanchala",
        //         age:22,
        //         state:"Delhi",
        //     },
        //     {
        //         name:"Reeti",
        //         age:20,
        //         state:"mumbaii",

        //     },
        //     {
        //         name:"Ram",
        //         age:50,
        //         state:"UP",
        //     }
        // ]
        // userDetails[0].state="bangalore"
        // console.log(userDetails)
// =====================================================
// 13 you have to print which person age is more print all ditails 
// let userDetails=[
//             {
//                 name:"Chanchala",
//                 age:22,
//                 state:"Delhi",
//             },
//             {
//                 name:"Reeti",
//                 age:60,
//                 state:"Mumbaii",
//             },
            
//             {
//                name:"Ram",
//                age:50,
//                state:"UP",
//             }
//         ]
//         let max= userDetails[0];
//         for(let i=1; i<userDetails.length; i++){
//                 if(userDetails[i].age>max.age){
//                         max=userDetails[i];
//                 }else{
//                         max=max;
//                 }
//         }
//         console.log(max)
// =============================================================
// CULCULATE AVERAGE

//  let Details=[
//                     {
//                         name:"Chanchala",
//                         age:22,
//                         state:"Delhi",
//                     },
//                     {
//                         name:"Reeti",
//                         age:60,
//                         state:"Mumbaii",
//                     },
                    
//                     {
//                        name:"Ram",
//                        age:50,
//                        state:"UP",
//                     }
//                 ]
//                 let str=0;
//                 for(let i=0; i<Details.length; i++){
//                        str+=Details[i].age;

//                 }
//                 let avreg=str/Details.length;
//                 console.log(avreg)
// ========================================================================
// 1.
// let ditails=[
//         {
//                 name:"virat kohli",
//                 runs:500,
//                 wickets:2,
//                 catches:5,
//         },
//         {
//                 name:"Rohi Sharma",
//                 runs:450,
//                 wickets:0,
//                 catches:3,
                
//         },
//         {
//                 name:"Jasprit Bumrah",
//                 runs:100,
//                 wickets:15,
//                 catches:1,
//         }
// ]
// let max=ditails[0];
// for(let i=0; i<ditails.length; i++){
//         if(ditails[i].runs> max.runs){
//                 max=ditails[i];
//         }else{
//         max=max;
// }
// }
// console.log(max.name);
// ====================================================
// 2 bangaya
        // let n=6;
        // let c=0;
        // if(n==1){  
        //         console.log(0)    
        // }else{
              
        //         while(n>1){
        //                 if(n%2==0){
        //                 n=Math.floor(n/2);
        //                 c++;
        //                 }else {
        //                         n=Math.floor(n*3+1)
        //                         c++;
        //                 }
        //         }
        // }
        // console.log(c);

// ================================================
// 3  bangaya
// let ditails=[
//         {
//                 name:"virat kohli",
//                 score:120,
//         },
//         {
//                 name:"rohit",
//                 score:95,

//         },
//         {
//                 name:"dhoni",
//                 score:105,
//         }
// ]
// let max=0;
// for(let i=0; i<ditails.length; i++){
//         if(ditails[i].score>=100){
//                 let max=ditails[i]
//                 console.log(max)
//         }
// }
// =====================================================
// 4 bangaya 
// let arr="programming is fun";
// let c=0;
// for(let i=0; i<arr.length; i++){
// if(arr[i]=="a"||arr[i]=="e"||arr[i]=="o"||arr[i]=="i"||arr[i]=="u"){
//         c=c+1;
// }
// }
// console.log(c)
// =========================================
// 5 bangaya
// let arr="javascript is awesome ";
// let str = arr.trim().split(' ');
// let long = str[0];
// for(let i = 0; i < str.length; i++){
//         if(str[i] > long){//         if(str[i] > long){

//                 long = str[i];
//         } 
// }
// console.log(long);
// ======================================================
// 6 bangaya
// let ditails=[
//         {
//                 name:"amit",
//                 marks:80,
//         },
//         {
//                 name:"sumit",
//                 marks:60,
//         },
//         {
//                 name:"neha",
//                 marks:90
//         }
// ]
// let c=0;
// let d=0;
// let max=0;
// for(let i=0; i<ditails.length; i++){
// c+=ditails[i].marks
//  d= c/ditails.length;

// }
// let box=[];
// let index=0;
// for(let i=0; i<ditails.length; i++){
// if(ditails[i].marks>d){
//         max=ditails[i];
//            box.push(max.name)  
       
//         }
// }
// console.log(box);
// =======================================================
// marze one object nex object
// objec={
//     d:6,
//     e:7,
// }
// obje={
//     a:3,
//     b:4,
//     c:5,
// }
// Object.assign(obje,objec);
// console.log(obje)
// --------------------------------------------------
obj=[
        {
                name:"jyoti",
                age:21,
        },
        {
                name:"bhumi",
                age:20,
        }
]
let max=obj[0];
for(i=0; i<obj.length; i++){
        if(obj[i].age >max.age){
                max=obj[i];
        }else{
                max=max;
        }
}
console.log(max.age)