// let day = 5;

// switch (day) {
//   case 1:
//     console.log("monday");
//    break;
//   case 2:
//     console.log("tuesday");
//     break;
//   case 3:
//     console.log("wednesday");
//     break;
//     case 4:
//     console.log("thursday");
//     case 5:
//         console.log("friday");
//         case 6:
//             break;
//             console.log("saterday");
//             case 7:
//                 console.log("sunday");
//                 case 8:
//                     console.log("invalid day")
// }

// ===========================================
// let str1="hello", str2="There";
// console.log(str1,str2);

// =======================================
// let str="hello", str1="there";
// let sum="hello"+"there";
// console.log(sum);
// ===================================
// let str="hello";
// console.log(typeof("hello"));
// ===============================

// let num=5;
// let str="10";
// let result= num+str;
// console.log(result);


// ===================================
// let str='10';
// let num=5;
// let result= Number(str)+num;
// console.log(result);

// ===================================
// let isRaining=true;
// let isWeekend=false;
// if(isRaining==isWeekend){
//     console.log("You don't need an umbrella");
// }else{
// console.log("You should bring umbrella");
// }

// ========================================
// let isRaining=true;
// let isWeekend=true;
// if(isRaining==isWeekend){
//     console.log("You don't need an umbrella");
// }else{
// console.log("You should bring umbrella");
// }


// ==========================================
// let isRaining=false;
// let isWeekend=true;
// if(isRaining==isWeekend){
//     console.log("You don't need an umbrella");
// }else{
// console.log("You should bring umbrella");
// }
// =======================================
// let value1=10;
// let value2="10";
// if(value1==value2){
//     console.log(true);
// }else{
//     console.log(false);
// }
// ====================================
// let a = false;
// let b = false;
// if(a == true){
//     if(b == true){
//         console.log(true);
//     }else{
//         console.log(false);
//     }
// }else{
//     console.log(false);
// }
// ====================================

// if(hasValidID ==true){
//     if(isAbove21 == true){
       
//     }else if(isInvited==true){
//         console.log(true);
//     }else{
//         console.log(false);
//     }
// }else{
//     console.log(false);
// }
// =====================================

// let hasValidID = true;
// let isAbove21 = false;
// let isInvited= false;
// if(hasValidID ==true){
//     if(isAbove21 == true || isInvited==true){
//        console.log(true)
//     }else{
//        console.log(false)
//     }
// }else{
//     console.log(false);
// }
// ====================================
// let a=10,b=20,c=11;
// if(a++>0|| b-->0 && --c == 10){

// }else{

// }
// console.log(a,b,c);
// ==============================
// SWAP ARRAY[10,20,30,40,50]
// OUT -[20,10,40,30,50]

// let arr=[10,20,30,40,50];
// let i=0;
// while(i<arr.length-1){
//     let temp=arr[i];
//     arr[i]=arr[i+1];
//     arr[i+1]=temp;
// i+=2;

// }
// console.log(arr);
// ======================================
// let n = 10;
// let output = "";

// while (n !== 1) {
//   output += n + " ";
//   if (n % 2 == 0) {
//     n = n / 2;
//   } else {
//     n = 3 * n + 1;
//   }
// }

// output += " 1";
// console.log(output);

// ======================================
// Input:29
// Output: 2 3 5 6 7 8 10 11 12 13 14 15 17 18 19 20

// Explanation: Skips 1, 4, 9  and 16 as they are perfect squares, and stops at 20


// let n=9;
// if(n>20){
//     n=20;
// }
// let i=1;
// while(i<=n){
//     let j=1;
//     let square=false;

//     while(j*j<=i){
//         if(j*j==i){
//         square=true;
//         }
//         j++;
//     }
//     if(!square){
//         console.log(i);
//     }
//     i++;
// }
// =============================================

// prime Number

// let n=18;
// let str="";
// let i=2;
// while( i<=n){
//     let count=0;
//     let j=1;
//    while( j<=i){
//     if(i%j==0){
//         count++; 
//     }
//     j++;
    
//    }
//    if(count==2){
//     str+=i;
//     str+=" ";
  
//    }
//    i++;
// }
// console.log(str);
// ===========================================
