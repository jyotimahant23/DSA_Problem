// 1. getFullYear()
// const d = new Date("2021-03-25");
// let v =   d.getFullYear();
// console.log(v);
// ==============================
// 2.getMonth()
// const d = new Date("2021-03-25");
// let v =   d.getMonth();
// console.log(v);
// =============================
// 3.getDate()
// const d = new Date("2021-03-25");
// let v =   d.getDate();
// console.log(v);
// ====================================
// 4.getDay()
// const d = new Date("2021-03-25");
// let v =   d.getDay();
// console.log(v);
// ====================================
// 5 getHours()
// const d = new Date("2021-03-30");
// let v =   d.getHours();
// console.log(v);
// ==================================
// 6.getMinutes()
// const d = new Date("2021-03-30");
// let v =   d.getMinutes();
// console.log(v);
// ===========================================
// 7.getSeconds()
//  const d = new Date("2021-03-30");
// let v =   d.getSeconds();
// console.log(v);
// ==============================
// 8 getMilliseconds()
// const d = new Date("2021-03-30");
// let v =  d.getMilliseconds();
// console.log(v);
// =====================================
// 9. getTime()
// const d = new Date("2021-03-30");
// let v =   d.getTime();
// console.log(v);
// ====================================
// 🔹 1. Print today’s full date and time using Date object.
// let today=new Date();
// console.log(today);
// =====================================
// 🔹 2. Print only current year.
// let corrent=new Date();
// console.log(corrent.getFullYear())
// ==============================================
// 🔹 3. Print current month number (0 to 11).
// let corrent=new Date();
// console.log(corrent.getMonth())
// =============================================
// 🔹 4. Print current month name (e.g., June).
// let today = new Date();
// let monthnumber=today.getMonth();
// let monthNames=[  "January", "February", "March", "April", "May", "June",
    // "July", "August", "September", "October", "November", "December"];
    // console.log(monthNames[monthnumber])
    // ====================================================
// 🔹 5. Print today’s date (e.g., 14 if today is 14th June).

// let today=new Date();
// let date=today.getDate();
// console.log(date);
// ===========================================================
// / 🔹 6. Print today’s date (e.g., 14 if today is 14th June).
// ============================================================
// 1:-
// function timeForMilkAndCookies(date) {
//     return date.getMonth() === 11 && date.getDate() === 24;
//   }
//   console.log(timeForMilkAndCookies(new Date(2013,11,24)))
//   console.log(timeForMilkAndCookies(new Date(2013,9,24)))
//   console.log(timeForMilkAndCookies(new Date(2009,0,24)))
// =============================================================
// let d=new Date(2002,11 ,24);
// if(d.getMonth ==11 && d.getDate==24){
//     console.log("yes");
// }
//     console.log("no");
// =======================================
// 1   Write a condition to check which date is later
//
// let date1 = new Date("2025-01-01");
// let date2 = new Date("2024-12-31");
// if(date1>date2) {
//     console.log(date1);
    
// }else{
//     console.log(date2);
// }
// =======================================

// 2 .Calculate the number of days between start and end
// let start = new Date("2025-01-01");
// let end = new Date("2025-01-10");
// let d=end - start;
// let b=d/(1000*60*60*24)
// console.log(b);
// ==============================================================
// ============================================================================
// 1. Create a new Date object to get the current date and time.
// let currentdate= new Date();
// console.log(currentdate);

// 2. Use a method to get the current year
// let today = new Date();
// let year = today.getFullYear();
// console.log(year);

// 3. Get the current month (note: months are 0-indexed)
// let now=new Date();
// let month= now.getMonth();
// console.log(month);

// 4. Convert the date to a readable string like "Thu Jun 27 2025"
// javascript
// let date=new Date();
// let readable= date.toDateString();
// console.log(readable);


// 5. Create a Date object for 15th August 2025
// let day=new Date("2025-08-15")
// console.log(day);

// 6. Check which date is later
// let date1= new Date("2025-01-01")
// let date2= new Date("2025-02-02")
// if(date1>date2){
//     console.log(date1);
    
// }else{
//     console.log(date2);
    
// }


// 7. Calculate the number of days between start and end
// let start=new Date("2025-01-01")
// let end=new Date("2025-01-10")
// let time=end-start;
// let date=time/(1000*60*60*24)
// console.log(date);

// 8. Add 5 days to today's date
// let date=new Date();
// date.setDate(date.getDate()+5)
// console.log(date);

// 9.Calculate the total Minutes between start and end
// let start=new Date("2025-01-01");
// let end=new Date("2025-01-10");

// let mili=end-start;
// let min=mili/(1000*60);
// console.log(min);


let c=new Date()
console.log(c.ge())