// 1:-Check Even or Odd

// function evenodd(n){
//     if(n%2==0){
//         return "true";
//     }else{
//         return "false";
//     }
// }
// console.log(evenodd(10));
// console.log(evenodd(11));
// ======================================

// 2:-Sum of Digits
// function sumodd(n){
//     let sum=0;
//     let a=0;
//     while(n>0){ 
//         a=n%10;
//         sum+=a;
//         n=(n- n%10)/10;
//     }
//     return sum;
   
// }
// console.log(sumodd(123));
// ===========================================

// 3:-Check Prime Number

// function CheckPrime(n){
//     if(n<=1) return "no" ;

//     for(let i=2; i<n; i++){
//         if(n%i==0){
//             return "no";
//         }
//     }
//     return "yes";
// }
// console.log(CheckPrime(9));
// console.log(CheckPrime(1));
// console.log(CheckPrime(7));
// console.log(CheckPrime(11));
    // =========================================== 

//    4:-Factorial   
// function Factorial(n){
// let sum=1;
// while(n>0){
//     sum=sum*n;
//     n--;
// }
// return sum;
// }
// console.log(Factorial(5));
// ==========================================

// 5:-Reverse a String
// function Reverse(n){
//     let str="";
//     for(let i=n.length-1; i>=0; i--){
//      str+=n[i];
//     }
// return str;
// }
// console.log(Reverse("hello"));
// console.log(Reverse("world"));
// ===================================================
// // 6:-Check Palindrome
// function palindrome(n){
//     let sum=0;
//        let a=0;
//        let p=n;
//     while(p>0){
//          a=p%10;
//         sum=sum*10+a;
//         p=(p-p%10)/10;
//     }
//     if(sum==n){
//         return "true";
//     }else{
//         return "false";
//     }
// }
// console.log(palindrome(121));
// console.log(palindrome(122));
// // ==================================================

// 7:-Count Vowels
// let n="jyoti";
// let c=0;
// for(let i=0; i<n.length; i++ ){ 
//     if(n[i]== "a" || n[i]== "e"|| n[i]== "o" || n[i]== "i" || n[i]== "u"){
//      c++;
//     }
// }
// console.log(c);
// ================================================

// 8:-capitalize First Letter
function capitalize(st){
let cap="";
cap = cap+st[0].toUpperCase();
for(let i=1;i<st.length; i++){
    if(st[i]==" "){
        cap=cap+" ";
        cap=cap+st[i+1].toUpperCase();
        i=i+1
    }else{
   
        cap=cap+st[i];
    }
}
console.log(cap);

}
let a="i am girl";
( capitalize(a))
//
// ===========================================
// 9:-Find Maximum Number

// function Maximum(arr){
//     let max=0;
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>max){
//             max=arr[i];
//         }else{
//             max=max;
//         }
//     }
//     return max;
// }
// console.log(Maximum([1,2,4,6,5,10]));
// ==========================================
// 10:-Remove Duplicates
// function Duplicates(arr){
//     let s=[];
//     let index=0;
//     for(let i=0;i<arr.length;i++){
//         let isduplicate=false;
    
//         for(let j=0; j<index; j++){
//             if(arr[i]===s[j]){
//                 isduplicate = true;
//                 break;
               
//             }
            
//         }
//         if(!isduplicate){
//             s[index]=arr[i];
//             index++;
        
//     }
// }

// return s;
// }
// console.log(Duplicates([1,2,3,3,4,2,5]));
// ===================================================
// let s= "navgurukul";
// let t=[];
// index=0;
// let k="g";
// for(let i=0; i< s.length; i++){
//     if(s[i]==k){
//         t[index]=s[i];
//         index++;

//     }
// }
// console.log(t);
// ================================

// 11:-Sum of Array Elements

// let arr=[1,2,3,4];
// let sum=0;
// for(let i=0; i<arr.length; i++){
//     sum+=arr[i];
// }
// console.log(sum);
// =====================================

// 12:-Check if Array Contains a Value
// function number(arr){
//     let k="e";
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]==k){
//             return "yes";
//         }

//     }
//     return "no";
// }
// console.log(number("hello"))
// console.log(number("word"))
// ==================================================

// check minimum number
//
// function minimum(arr){
//     let min=arr[0];
//     for(let i=1; i<arr.length; i++){
//         if(arr[i]<min){
//             min=arr[i];
//         }else{
//             min=min;
//         }
//     }
//     return min;
// }
// console.log(minimum([2,4,5,6]));
// ==============================================

// let arr=[1,2,3,4,5];
// arr.splice(4,0,6,7);
// console.log(arr);


// function name(arr){
//     let max=0;
//     for(let i=0; i<arr.length; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(i==max){
//             max=arr[i]*arr[j+1];
//         }
        
//     }
//   }
//   return max;
// }
// console.log(name([2,3,5,3]))

// function na(RBPQ){
//     let m= R*P;
//     let n=B*Q;
//     if(m>n){
//         return m;
//     }else{
//         return n;
//     }
// }
// console.log(na([2353]));
// ==========================================
// let n="jyoti";
// let c=0;
// for(let i=0;i<n.length; i++){
// if(n[i]=="a" || n[i]=="e"|| n[i]=="i" || n[i]=="o" || n[i]=="u"){
//     c++;
// }
// }
// console.log(c);
// ======================================================
//            CALLBACK FUNCTION
// ===========================================================
// function n(name,callback){
//     console.log("lailsi"+name);
//     callback();
    
// }
// function m(){
//     console.log("Thakur");
    
// }
// n(" "+"is a" , m)
// =======================================
// function input(a,b,callback){
//  let s=a*b
//     callback(s);
    
// }
// function inp(num){
// console.log(num);

// }
// input(3,5,inp)
// =======================================================
// function n(num, callback){
// for(let i=0; i<num; i++){
// callback(m)
// }
// }
// function m(number){
  
//     console.log("hello");
// }
// n(3,m)
// ================================================
// function num(n,callback){
// for(i=0; i<n.length;i ++){
//     if(n[i]%2===0){
//         callback (n[i]);

// }
  

//     }
// }
// function input(number){
//     console.log(number);
   
// }
// num([1,2,3,4,5],input)