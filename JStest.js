// INPUT=[1,2,3,4,5]
// INPUT=[3,4,5,6]
//  OUT=[3,4,5]

//  let arr1=[1,2,3,4,5];
//  let arr2=[3,4,5,6];
//  let str=[];
//  let index=0;
//  for(let i=0;i<arr1.length; i++){
// //     for(let j=0; j<arr2.length; j++){
// //         if(arr1[i]==arr2[j]){
// //           str[index]=arr1[i];
// //           index++;
// //         }
// //     }
// // }console.log(str);
// =========================================================
// convert binary to decimal

// function num(n){
//     let decimal=0;
//     let paw=0;
//     for(let i=n.length-1;i>=0; i--){
//         if(n[i]=="1"){
//             decimal+=2**paw;
//         }
//         paw++;
//     }
//     return decimal;

// }
// console.log(num("1011"))

// ====================================================

// panagram 
// function a(name) {

//     let b = name.toUpperCase();
//     let count=0;
//     for (let i = 0; i < b.length; i++) {
//         if (b[i] == "A" || b[i] == "B" || b[i] == "C" || b[i] == "D" 
//         || b[i] == "E" || b[i] == "F" || b[i] == "G" || b[i] == "H" 
//         || b[i] == "I" || b[i] == "J" || b[i] == "K" || b[i] == "L" || b[i] == "M" 
//         || b[i] == "N" || b[i] == "O" || b[i] == "P" || b[i] == "Q" || b[i] == "R" 
//         || b[i] == "S" || b[i] == "T" || b[i] == "U" || b[i] == "V" || b[i] == "W"
//         || b[i] == "X" || b[i] == "Y" || b[i] == "Z") {
//         count++;
//         }else if(count==26){
//             return "yes";
//         }else{
//             return "no";
//         }
//     }
// }
// console.log(a("The Cat is on the table "));
// console.log(a("abcdefghijklmnopqrstuvwxyz "));

// =======================================================================================================

// Check if a number is power of two
// function num(n){
//     let sum=0;
//     for(let i=0;i<n; i++){
//         if(2**i===n){
//        return "yes";

//         }
       
//     }
//     return "no";
// }
// console.log(num(16));
// console.log(num(26));

// / ================================================================
// convert binary to octal 
// function a(n){
//     let octal=0;
//     let pow=0;
//     for(let i=0; i<n.length;i++){
//         if(n[i]=="1"){
//             octal+=2**pow;
//         }
//         pow++;
//     }
//     let str="";
//     while(octal>0){
//         let b=octal%8;
//         str=b+str;
//         octal=(octal-octal%8)/8;
//     }
//     return str;
// }
// console.log(a("110011"));
// ==============================================

// covert binary to hexadecimal 


// ===============================================
// function num(arr){
   
//     let t=0;
//     t=arr.length/2;
//     let c=1;
//     let box=0;
//     for(let i=0; i<arr.length; i++ ){
      
//         for(let j=i+1; j<arr.length; j++){
   
//             if(arr[i]==arr[j]){
//                 box=arr[i]
//                 c++;
//             }
//         }
//         if(c>t){
//           return box;
//         }else{
//             return -1;
//         }
//     }
// }
// console.log( num([1,1,1,2,3]));
// console.log( num([5,5,5,5,5]));
// console.log( num([3,3,4,2,3]));
// console.log( num([1,2,3,4]));
// console.log( num([-1,-1,-1,2,3]));
// console.log(num([ 11, 12, 13, 14, 11, 12, 13, 14 ]));
// =====================================================================
// let arr = [5, 10, 8, 20, 15];

// let max = Math.max(...arr);
// let newArr = arr.filter(num => num !== max);
// let secondMax = Math.max(...newArr);

// let sum = max + secondMax;
// console.log(sum)
// =======================================================
// let arr=[1,0,1,0,1,1];
// let a=0;
// let b=0;
// let s=0;
// for(let i=0; i<arr.length; i++){
//     if(arr[i]===0){
//         a++;
//     }else{
//         b++;
//     }
//     if(a<b){
//         s=a*2;

//     }else{
//         s=b*2;
//     }
// }
// console.log(s)
// ==============================================
// let arr=[4,2,1,3,6,5];
// let temp=0;
// let c=0;
// for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i] > arr[j]){
//             temp = arr[i];
//             arr[i] = arr[j];
//             arr[j] = temp;
//             c++;
//         }
      
//     }
// }
// console.log(c);
// =======================================================
// function arr(a){
//     let temp=0;
//     let c=0;
//     for(let i=0; i<a.length; i++){
//         for(let j=i+1; j<a.length; j++){
//             if(a[i]>a[j]){
//                 temp=a[i];
//                 a[i]=a[j];
//                 a[j]=temp;
//                 c++;
//             }
//         }
//     }
//     return c;
// }
// console.log(arr([1,2,4,5,6,7,3]));
// console.log(arr([1,4,2,3]));
// console.log(arr([1,2,4,3]));
// console.log(arr([1,2,6,7,3]));
// ===================================================================
// function num(a){
//     let s=0;
//     for(let i=0; i<a.length; i++){
//         if(a[i]>=1){
//             s+=a[i]
//         }
//     }
//     return s;
// }
// console.log(num([1,-2,3,4,-5]))
// console.log(num([-10,-20,-30,0]))
// console.log(num([5,10,15]))
// console.log(num([-10,-20,-30,-40]))
// console.log(num([42]))
// ================================================================
// function num(a){
//     let box=[];
//     let ind=0;
//     let s=0;
//     let c=a.length;
//     for(let i=0; i<a.length; i++){
//         s+=a[i];
//     }
//     let d=s/c;
//     for(let i=0; i<a.length; i++){
//         if(a[i]>d){
//             box[ind]=a[i]
//             ind++;
//         }
//     }
//     return box;

// }
// console.log(num([2,4,6,8,10]))
// console.log(num([1,1,1,1]))
// console.log(num([-5,-2,0,3,7]))
// console.log(num([10]))
// console.log(num([-10,-20,-30,-40]))
// ===============================================

// function num(a, b) {
//     let s = [];
//     for (let i = 0; i < a.length; i++) {
//         for (let j = 0; j < b.length; j++) {
//             if (a[i] === b[j]) {
//                 if (!s.includes(a[i])) {
//                     s.push(a[i]);
//                 }
//             }
//         }
//     }
//     return s;
// }



// console.log(num([1,2,3,4],[3,4,5,6]));
// console.log(num([10,20,30,40],[50,60,70,80]));
// console.log(num([1,1,2,2,3],[2,2,3,4]));
// console.log(num([-5,-3,-1,0,2,4],[-3,1,2,3,4]));
// console.log(num([5,10,15,20],[10,15]));
// console.log(num([7,8,9],[7,8,9]));

// ============================================================
// function encode(a) {
//     a = a.split("");
//     let str = "";
//     let c = 1;

//     for (let i = 0; i < a.length; i++) {
//         if (a[i] === a[i+1]) {
//             c++;
//         } else {
//             str += a[i] + c;
//             c = 1; 
//         }
//     }
//     return str;
// }
// console.log(encode("aaabbc"))
// console.log(encode("abc"))
// console.log(encode("aaaaaa"))
// console.log(encode("aAaA"))
// console.log(encode("zzzzzzzzzz"))
// console.log(encode("abababababa"))
// ==================================================================
// function num(a){
//     let box=[];
//     let str=""
//     for(let i=0; i<a.length; i++){
       
//             if(!box.includes(a[i])){
//                 box.push(a[i]);
            
//         }

//     }
//     for(let i=0; i<box.length; i++){
//         str+=box[i];
//     }
//     return str;
// }
// console.log(num("programing"))
// console.log(num("abc"))
// console.log(num("abcd"))
// console.log(num("ban"))
// console.log(num("Misp"))
// ===========================================================
// function num(a,b){
//     let s=[];
//     if(a.includes(b)){
//     s=a.indexOf(b)
//     }else{
//         s=-1;
//     }
//     return s;
   
// }
// console.log(num("hello","ll"))
// console.log(num("abcdef","gh"))
// console.log(num("aaaaa","aaa"))
// console.log(num("openai","pen"))
// console.log(num("abcabcabc","cab"))
// ================================================================
// function num(a,b){
// let arr=a.concat(b);
//    arr.sort();
//    let s="";
//  if(arr.length%2===0){
//      s=arr.length/2;
//  }else{
    

//  }
//  return s;

// }

// console.log(num([1,3],[2]))
// ===================================================
