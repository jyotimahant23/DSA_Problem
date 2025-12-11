// DELETE
// input[1,2,3,4,5]
// output[1,3,4,5]

// let arr=[1,2,3,4,5];
// for(let i=0;i<arr.length;i++){
//     let t=2;
//     if(arr[i]==t){
//    let temp=arr[i];
//         for(let j=i;j<arr.length-1;j++){
//             arr[j]=arr[j+1];

//         }
//         arr.length=arr.length-1;

//     }
// }
// console.log(arr);
// ==============================================
// X BANANA

// let n=5;
// for(let i=0;i<n;i++){
//     let str="";
//     for(let j=0; j<n; j++){
//         if(j==i){
//             str+="*";
//         }else if(j==n- i-1){
//             str+="*";
//         }
//         else{
//             str+= " ";
//         }
//     } 
//     console.log(str); 
//  } 

// ==================================================================
// let arr=[1,2,3,4,5,6];
// let T=6;
// let k=1;
// let temp=0;
// for(let i=1;i<arr.length;i++){
//     temp = arr[i]
//     arr[i] = 6

//   console.log(arr)
// }

// ============================================================================
// input[1,2,3,4,5]
// out-[1,3,4,5,2]

// let arr=[1,2,3,4,5];
// for(let i=0;i<arr.length;i++){
//     let t=2;
//     if(arr[i]==t){
//         let temp = arr[i];
//         for(let j=i;j<arr.length-1;j++){
//             arr[j]=arr[j+1];

//         }
//         arr[arr.length - 1] = temp;

//     }
// }
// console.log(arr);

// ====================================================================================

//
// input-[1,2,3,4,5,6,7]
// output-[5,6,7,1,2,3,4]

// let arr=[1,2,3,4,5,6,7];
// let k=3;
// let n=arr.length;
// let newarr=[];
// let index=0;
// for(let i=n-k;i<n;i++){
//     newarr[index]=(arr[i]);
//     index++;
// }
// for(let i=0;i<n-k;i++){
//     newarr[index]=(arr[i]);
//     index++;

// }
// console.log(newarr);
// ===============================================

// * * * *
// *     *
// *     *
// * * * *

// let n=4; 
// for(let i=0;i<n;i++){
//     let str="";
//     for(let j=0;j<n;j++){
//     if(j==0){
//         str+="*";
//     }else if(j==n-1){
//         str+="*";
//     }else if(i==n-1){
//         str+="*";
//     }else if(i==0){
//         str+="*";
//     }else{
//         str+=" ";
//     }
// }console.log(str);

// }
// =======================================================
// let arr=["rsq","6hi","g","rsq6hig"];
// let T="rsq6hig";
// let sum=[];
// let str="";
// let index=0
// for(let i=0;i<arr.length-1;i++){
//     str+=arr[i];
// }if(str==T){
//     sum[index]=true;
// }else{
//    sum[index]=false;
// }
// console.log(sum);
// ====================================================
// ANSWER 25
// let arr=[[3,4,5],[1,6,8],[2,7,9]]
// let sum=0;
// for(let i=0; i<arr.length; i++){
//     for(let j=0; j<arr.length; j++){
//         if(j==i){
//             sum+=arr[i][j];
//         }else if(j==arr.length-1-i){
//             sum+=arr[i][j];
//         }
//     }
// }console.log(sum);
// =====================================================
// ANSWE [1,1,1,0,0,0]
// let arr = [0, 1, 0, 1, 0, 1, 0];
// let str = [];
// let index = 0;
// for (let i = 0; i < arr.length; i++) {
//     if (i % 2 !== 0) {
//         str[index] = arr[i];
//         index++;
//     }  
//      }
//      for(let i=0;i<arr.length;i++ ){
//         if(i%2==0){
//             str[index]=arr[i];
//             index++;
//         }

// } console.log(str);
// ===================================================

// let n=5;
// str="";
// for(let i=1; i<=n; i++){
// let j=1;
// if(j==1){
//     str+="*"
//     j++;
// }else if(i==n){
//     for(let m=1; m<=n; m++){
//         str+="*";
//     }
// }else{

// }
// }

// ===========================================

// DUBLICATE
// let arr=[1,5,3,2,5,3];
// let str=[];
// let index=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==-1){
//      for(let j=i+1; j<arr.length;j++){
//         if(arr[i]==arr[j]){
//             str[index]=arr[i];
//             index++;
//             arr[j]=-1;
            
//         }
//      }
//     }
// }
// console.log(str);
// ==================================================
// SECONDMAX
// let arr=[5,6,9,8,7,6];
// let str=[];
// let max=0;
// let smax=0;SECONDMAX
// for(let i=0;i<arr.length;i++ ){
//    if(arr[i]>max){
//     smax=max;
//     max=arr[i];
//    }else if(arr[i]>smax && arr[i] !==max){
//     smax=arr[i];
//    }
// }console.log(smax);

// ========================================================
// *      *
// **    **
// ***  ***
// ********
// let n=4;
// let str="";
// let i=1;
// while(i<=n){
//     let j=1;
//     while(j<=i){
//         str+="*";
//         j++;
//     }
//     let k=1;
//     while(k<=n-i){
//         str+=" ";
//         k++;
//     }
//     let m=1;
//     while(m<=n-i){
//         str+=" ";
//         m++;
//     }
//     let l=1;
//     while(l<=i){
//         str+="*";
//         l++;
        
//     }
//     str+="\n";
//     i++
   

// }console.log(str);

// ===============================
// HCF
// let a=12;
// let b=18;
// let hcf=1;
// let min=0;
// if(a<b){
//     min=a;
// }else{
//     min=b;
// }for(let i=1;i<=min; i++){
// if(a%i==0 && b%i==0){
//     hcf=i;
// }
// console.log(hcf);
// }
// ==========================================
// let n=4;
// let str="";
// let i=1;
// while( i<=n){
//     if(i%2!==0){
//         for(let j=1; j<=n; j++){
//             str+=j+" ";
//     }   
//     }else{
//         for(let k=n; k>0;k-- ){
//             str+=k+" ";
//     }
//     }
//     str+="\n";
//     i++;
    
  
// }console.log(str);
// ===============================================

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

// =======================================
// INPUT=[1,2,3,4,5]
// INPUT=[3,4,5,6]
// OUT=[3,4,5]
// let arr1=[1,2,3,4,5];
// let arr2=[3,4,5,6];
// let str=[];
// let index=0;
// for(let i=0;i<arr1.length; i++){
//     for(let j=0; j<arr2.length; j++){
//         if(arr1[i]==arr2[j]){
//           str[index]=arr1[i];
//           index++;
//         }
//     }
// }console.log(str);
// ================================================
// palindrom number

// let n=131;
// let c=0;
// while(n>0){
//     let a=n%10;
//     c=c*10+a;
//    n= Math.floor(n/10);
// }
// let d=n;
// if(c==d){
//     console.log("yes");
// }else{
//     console.log("no");
// }

// ==============================================
 
// INPUT=101;
// OUT= 5;
// let n= 101;
// let a=0;
// let sum=0;
// let power=0;
// while(n>0){
// a=n%10;
// sum+=a*(2**power);
// n=Math.floor(n/10);
// power++;
// }
// console.log(sum);
// ==================================


//    ****
//    *  *
//    *  *
//    *  *
// let n=4;
// for(let i=0;i<n; i++){
//     let str="";
//      for(let j=0; j<n; j++){
//         if(j==0){
//          str+="*";
//           }else if(i==0){
//             str+="*";
//               }else if(j==n-1){
//                 str+="*";
//         }else{
//             str+=" ";
//         }
//       }
//  console.log(str);
//     }
//   ===========================================
// let arr=[1,2,3,4,5];
// let n=arr.length;
// let str=[];
// let index=0;
// let k=2;
// for(let i=n-k; i<n; i++){
//     str[index]=arr[i];
//     index++;
// }
// for(let i=0; i<n-k; i++){
//     str[index]=arr[i];
//     index++;
// }
// console.log(str);
// =======================================================

// function factorchain(arr){
//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i+1]%arr[i]!==0){
//             return false;
    
//         }
// }
// return true;

// }
// console.log(factorchain([2,4,6,7,12]));
// console.log(factorchain([1,2,4,8,16,32]));

// ====================================================


// let n=5;
// let a=0;
// let b=1;
// let c=0;
// let i=1;
// while(i<=n){
//     a=b;
//     b=c;
//     c=c+a;
//     i++;
// }
// console.log(c);
// ===========================================

// object
// const products={"shampoo":5.99,"rubber": 15.99};
// let sum=0;
// for(let key in  products){
//     sum=sum+products[key];
// }if(sum>50.99){
//     console.log("true");
// }else{
//     console.log("false")
// }
// ==========================================
// anagram
// 
// let arr=["eat", "tea", "tan" , "ate","nat","bat"];
// let str=[];
// let index=0;
//          sum+=arr[i];
//          p++;
    
//     for(let j=i+1; j<arr.length; j++){
//         if(sum==arr[j]);
//     }
    
        
 

// console.log(str);
// ==================================================================

// input=[1,2,3,4,5]
// out=[3,4,5,1,2]

// let arr =[1,2,3,4,5];
// let s=[];
// let index=0;
// let k=2;
// for(let i=k;i<arr.length;i++){
//   s[index]=arr[i];
//   index++;

// }
// for(let i=0; i<k; i++){
//   s[index]=arr[i];
//   index++;
// }
// console.log(s);
// =====================================================

// let arr=[100,4,200,1,2,3];
// let s=[];
// let index=0;
// let c=0;
// arr.sort();
// for(let i=0;i<arr.length; i++){
//   if(arr[i]<arr[i+1]){
//     c++;
//     s[index]=arr[i];
//     index++;
//   }
 
//   s[index]=(arr[arr.length-1]);
// }

// console.log(s+" "+(c+1));

// ===================================================
// *****
// *
// *****
// *
// *****

// let n=7;
// for(let i=0;i<n; i++){
//     let row="";
//     for(let j=0; j<n; j++){
//         if(i==0){
//             row=row+"*";
//         }else if(j==0){
//             row=row+"*";

//         }else if(i%2==0){
//             row=row+"*";
//         }
//     }
//     console.log(row);
// }
// =================================================
// check perfect Number

// function  arr(n){
// let sum=0;
//     let j=1;
//     while(j<n){
//     if( n%j==0){
//         sum+=j;
//         j++;

//     }else if(sum==n){
//         return "yes";
//     }else{
//         return "no";
//     }
    
//     }

// }

//  console.log(arr(7));
// =================================================
// print starting 5 number perfet
// let count = 0;
// let num = 1;

// while (count <=5) {
//     let sum = 0;

//     for (let i = 1; i < num; i++) {
//         if (num % i == 0) {
//             sum += i;
//         }
//     }

//     if (sum === num) {
//         console.log(num);
//         count++;
//     }

//     num++;
// }
// =====================================================
// console.log('a=${a}');
// let a="AB";
// let b="CD";
// console.log(a.concat(b))


// let a="AB";
// let b="CD";
// let c="xyzB";
// console.log(c.includes("B"))


// let A = "ab";
// console.log(A.toUpperCase())


// let a="AV";
// console.log(a.toLowerCase())

// let a="navgurukul";
// console.log(a.slice(3,10))
// =============================================
// function Reverse(n){
//         let str="";
//         for(let i=n.length-1; i>=0; i--){
//          str+=n[i];
//         }
//     return str;
//     }
//     console.log(Reverse("hello,jashpur,students"));
    
// ================================================================
// convert binary to octal 
// function a(n){
//     let octal=0;
//      let pow=0;
//      for(let i=0; i<n.length; i++){
//         if(n[i]=="1"){
//             octal+=2**pow;
//         }
//         pow++;

//      }
//      let str="";
//      while(octal>0){
//         let d=octal%8;
//         str=d+str;
//         octal=(octal-octal%8)/8;
//      }
//      return str;
// }
// console.log(a("110011"));
// ==============================================
 

// let arr=["happy birthday","hawwy birthday"];
// let str=[];
// let index=0;
// for(let i=0; i<arr.length; i++){
//    for(let j=0;j<arr.length; j++){
//       if(arr[i]!==arr[j]){
//          str[index]=arr[i];
//       }
//    }
// }
// console.log(str);
// ==================================================

// let obj={
//    likes:2,
//    dislikes:3,
//    followers:10,
// }
// let k=[]
// for(let key in obj){
//    let m=[key , obj[key]];
//    k.push(m)
// }
// console.log(k);
// ===================================
// let obj={
//    D:1,
//    B:2,
//    C:3,
// }
// let k=[];
// for(let key in obj){
//    let m= [key, obj[key]];
//    k.push(m)
// }

// console.log(k);
// ========================================

// let [a,b,c,d]=[0,0,20,5];
// let total=0.75;
// let e=a*0.25;
// let f=b*0.10;
// let g=c*0.05;
// let h=d*0.01;
// let sum=e+f+g+h;
// if(sum>=total){
//    console.log("true");
// }else{
//    console.log("false");
// }
// ==========================================
// let a=["a1", "bb", "c2", ];
// let k=[];
// for(let i=0; i<a.length;i++){
//    if(a[i]>=0 && a[i]<=9){
//       k.push(a[i]);

//    }
// }
// let d=a.includes(0,9);

// console.log(d);
// ===========================================
// function capitalize(st){
//    let cap="";
//    cap = cap+st[0].toUpperCase();
//    for(let i = 1;i < st.length; i++){
//        if(st[i]==" "){
//            cap = cap + " ";
//            cap = cap + st[i+1].toUpperCase();
//            i=i+1
//        }else{
      
//            cap = cap + st[i];
//        }
//    }
//    console.log(cap);
   
//    }
//    let a = "i am girl";
//    ( capitalize(a));
// ===========================================
// function arr(n,m){
//    let c=0;
//    for(let i=0; i<m.length; i++){
//          if(n[0]==m[i]){
//             c++;

//          }
//       }
//      return c;
//    }
//  console.log(arr("a","edabit"));
//  console.log(arr("b","bit fat bubble"));
//  console.log(arr("c","Chamber of secrets"));
// ============================================================
// function arr(n){
//     let a=n.split();
//     let b=a.map();
//     let d=b.join("");
//     return d;
// }
// console.log(arr("string"))
// ========================================
//
// ============================================
// function arr(n){
//     let st=" ";
//     let index=0;
//     for(let i=0; i<n.length; i++){
//         st+=n[i]+n[i];
       

//     }
//     return st;
// }
// console.log(arr("string"));
// ===============================================
// function n(arr) {
//     for (let i = 0; i < arr.length /2 ; i++) {
//         if (arr[i] != arr[arr.length - 1 - i]) {
//           return "no";
//         }
//       }
//       return "yes";
//     }

// console.log(n([1,2,1]));
// console.log(n([2,1,1,6,1]));
// ===========================

// function n(arr){
//    for(let i=0; i<arr.length/2; i++) {
//     if(arr[i]!=arr[arr.length-1-i]){
//         return "no";

//     }
//    }
//    return "yes";
// }
// console.log(n([1,2,3,5]))

// ============================================

// function arr(n){
// let box=[];
// let index=0;
// for(let i=0; i<n.length; i++){
//     if(typeof n[i]=== "number"){
//         box[index]=n[i];
//         index++;
//     }
// }
// return box;
// }
// console.log(arr([1,2,"a","b"]));
// console.log(arr([1,"a","b","1","5"]))
// =====================================================
// function n(arr){
//     let short= arr.sort();
//     let box=[];
//     let index=0;
//     for(let i=0; i<short.length; i++){
//       box[index]=short[i][0];
//       index++;
                
//     }
// return box.join("");
// }
// console.log(n(["My","Nmae","Is","Jyoti"]));
// =========================================================
// find prime number
// function n(arr){
//     for(let i = 0; i < arr.length; i++){
//         let num = arr[i];
//         let count = 0;

//         for(let j = 1; j <= num; j++){
//             if(num % j == 0){
//                 count++;
//             }
//         }

//         if(count == 2){
//             console.log("yes");
//         } else {
//             console.log("no");
//         }
//     }
// }

// n([8, 7, 5, 10]);
// ==============================================
// function n(arr){
//     let X=[];
//     for(let i=0; i<arr.length ; i++){
//         let c = 0;
//         for(let j=1; j <= arr[i]; j++){
//             if(arr[i] % j == 0){
//                 c++;
//             }
//         }
//         if(c===2){
//         X.push(arr[i]);
//         }
//     }
//     console.log(X + " = " + X.length);
    
// }
// n([1,2,3,4,5,6,7,8,9,11]);


// =======================================================
// function n(a,b, arr){
//     let box=[];
//     let index=0;
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>a && arr[i]<b){
//             box[index]=arr[i];
//             index++;
//         }
       
//     }
//     return box;
// }
// console.log(n(3,8,[1,5,95,0,7]));
// =================================================
// let arr=[1,2,3,4,5];
// let t=3;
// for(let i=0; i<arr.length; i++){
//     if(arr[i]==t){
//         let temp=arr[i];
//         for(let j=i; j<arr.length-1; j++){
//             arr[j]=arr[j+1];

//         }
//         arr.length=arr.length-1;
//     }
// }
// console.log(arr);
// =================================================

// DUBLICATE
// let arr=["flow","fly", "flow",];
// let str=[];
// let index=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==-1){
//      for(let j=i+1; j<arr.length;j++){
//         if(arr[i]==arr[j]){
//             str[index]=arr[i];
//             index++;
//             arr[j]=-1;
            
//         }
//      }
//     }
// }
// console.log(str); 
// // =========================================
// let arr=[1,2,3,4,5];
// let t=2;
// let box=[];
// let index=0;
// for(let i=0; i<arr.length; i++){
//     if(arr[i]==t){
//         box[index]=arr[i];
//     }
// }
// console.log(box);
// ==================================
// PERFECT NUMBER
// let arr=[6,5]
// let c=0;
// for(let i=0; i<arr.length; i++){
  
//     for(  let j=1;j< arr[i]; j++){
//         if(arr[i]%j==0){
//             c+=j;
//         }
//     }
//     if(c===arr[i]){
//         console.log("yes");
//     }else{
//         console.log("no")

//     }
// }

// ============================================
// let a=78,b=20;

// let n =  a>b? a :b;
// console.log(n);
// ==============================
// function n(a){
//     let str="";
//     for(let i=a.length-1; i>=0; i--){
//         str +=a[i]+" ";
        
//     }
//     return str.trim();
// }
// console.log(n(["Hello"," World"]))
// ========================================================
// function n(a){
//     return a.reverse().join(" ");
// }
// console.log(n(["hello","world"]))
// ======================================================
// function arr(n){
//     let sum=0;
//     for(let i=1; i<=n; i++){
//         sum=sum+i;
//     }
//     return sum;
// }
// console.log(arr(4));
// console.log(arr(13));
// console.log(arr(600));
// ===========================================

// let a=10; 
// function n(){
//     return a
// }
// console.log(n());

// ===============================


// const c=(a,b)=> a+b;
// ==============================================
// MARGE
// let arr=[1,2,3,4];
// let arr1=[5,6,7];
// let box=[];
// let index=0;
// for(let i=0; i<arr.length; i++){
//     box[index]=arr[i];
//     index++;
// }
// for(let j=0; j<arr1.length; j++){
//     box[index]=arr1[j];
//     index++;
// }
// console.log(box);
// ===========================================
// FIND INDEX NUMBER
// let arr=["hi","edabit","fgh","abc"]
// let t="abc";
// let c=0;
// for(let i=0; i<arr.length; i++){
// if(arr[i]!==t){
// c=c+1;
// }else{
// console.log(c)
// }
// }
// ============================================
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
// console.log(arr,c);
// ==============================================


// let num=10;
// let i=1;
// while(i<=num){
//     if(i===7){
//         break;
//     }
//     console.log(i);
//     i++;
// }

// for (let i = 1; i <= num; i++) {
//     if (i === 3) {
//       continue; 
//     }
//     console.log(i);
//   }
//=====================================================
// UNIC NUMBER
// let arr=[1,2,1,3,4,5,2];
//  let index=0;
//  let box=[];
//  for(let i=0; i<arr.length; i++){
//         let c=0;
//          for(let j=0; j<arr.length; j++){
//                 if(arr[i]==arr[j]){
//                 c++;       
//             }
//         } 
//               if(c==1){
//               box[index]=arr[i];
//               index++;
//     }
//  }
// console.log(box);
// ================================================================
// MAX
// let arr=[1,2,6,8,3];
// let max=arr[0];
// for(let i=1; i<arr.length; i++){
//     if(arr[i]>max){
//         max=arr[i]
//     }else{
//         max=max;
//     }
// }

// console.log(max);
// ==================================================
// function arr(n){
//     for(let i=0; i<n.length; i++){
//         if(n[i]==1){
//             console.log(true);          
//         }else if(n[i]==0){
//             console.log(false);    
//         } 
//     }
// }

// arr("1010")
// //
//
// =========================================
// 1. bangaya 
// let arr=[3,8,5,12,7,10];
//  let even =arr.filter(arr=>arr%2==0);
//  console.log(even);
// ==============================================
//  2 bangaya
// let arr=["apple","banana","apple","orange","banana","apple"]
// let str=" ";
// for(let i=0; i<arr.length; i++){
//     if(arr[i]!==-1){
//         let c=1;
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i]==arr[j]){
//                 c++;
//                 arr[j]=-1;
//             }
//         }
//         str+=arr[i];
//         str+="=";
//         str+=c;
//         str+=" ";
//     }
// }
// console.log(str);
// =========================================================

// 3 bangaya

// function capitalize(st){
// let cap="";
// cap = cap+st[0].toUpperCase();
// for(let i=1;i<st.length; i++){
//     if(st[i]==" "){
//         cap=cap+" ";
//         cap=cap+st[i+1].toUpperCase();
//         i=i+1
//     }else{
   
//         cap=cap+st[i];
//     }
// }
// console.log(cap);

// }

//  capitalize("i am girl")
// ============================================


// ReOrder Digit
// [151,143, 98, 44, 121] - [115, 134, 89, 112];

// function reOrder(arr, v){
//     let array = [];
//     if(v == "asc"){
        
//         for(let i = 0; i < arr.length; i++){
//             let str = "";
//             str += arr[i];
//             let ar = str.split("").sort().join('');
//             array.push(ar);
            
//         }     
       
//     }else if(v == "dsc"){
       
//         for(let i = 0; i < arr.length; i++){
//             let str = "";
//             str += arr[i];
//             let ar = str.split("").sort().reverse().join('');
//             array.push(ar);
            
//         }  
//     }
//     return array;
   
// }
// console.log(reOrder([151,143, 98, 44, 121],"dsc"));

// 
// ===========================================================
// 4 bangaya
// let arr=[2,3,4];
// let box=[];
// let index=0;
// let sum=0;
// for(let i=0; i<arr.length; i++){
//     box[index]=arr[i]*arr[i];
//     index++;
//      sum = box.reduce((total, n)=>total+n,0)
// }
// console.log(sum);
// ===========================
// 5 bangaya
// let arr=[1,2,2,3,4,4,5];
// let box=[];
// let index=0;
// for(let i=0;i<arr.length; i++){
//     let c=1;
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i]==arr[j]){
//             c++;
//         }
//     }
//     if(c==1){
//         box[index]=arr[i];
//         index++;
//     }
// }
// console.log(box);
// ====================================

// let arr=[1,2,2,3,4,4,5];
// let out=[...new Set(arr)];
// console.log(out);
// =======================================
// convert object to array
// let user={
//     a:1,
//     b:2,

// }
// console.log(Object.entries(user));
// ========================================

// let n=4;

// for(let i=1; i<=n; i++){
//     let str=" ";
//     let p=i%2===0 ? 0:1;
//     for(let j=1; j<=i; j++){
    
//             str+=p;
//             p=1-p;
        
        
//     }
//     console.log(str);
// }

//========================================

// let arr=[1,5,9];
// let box=[];
// let index=0;
// let sum=0;
// for(let i=0; i<arr.length; i++){
//     box[index]=arr[i]**3;
//     index++;
//     sum = box.reduce((total, n)=>total+n,0)
// }

// console.log(sum);
// =========================================================
// let arr=[1,2,3,4,5,6,7,8,9,0];
// let str="";
// for(let i=0; i<arr.length; i++){
//     if(i<3){
//         str+=arr[i];
    
//     }else if (i<6){
//         str+=" ";
//         str+=arr[i];
//     }else if(i<10){
//         str+=" ";
//         str+=arr[i];
//     }
// }
// console.log(str.split());
// ====================================================
// let arr=[2,6,8,5,22,45,9];
// let box=[];
// let index=0;
// for(let i=0; i<arr.length; i++){

//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i]+arr[j]==15){
//             box[index]=i;
//             index++;
//             box[index]=j;
//         }
//     }
// }
// console.log(box);
// ===============================================
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
// let str = "";

// for (let i = 0; i < arr.length; i++) {
//     str += arr[i];
//     if (i === 2 || i === 5) {
//         str += "  ";
//     }
// }

// console.log(str.split());
// ===========================================

// let arr=[1,2,3,4,5,6,7,8,9,0];
// let c=arr. slice(0,3).join("")
// let d=arr.slice(3,6).join("")
// let e=arr.slice(6,10).join("")
// console.log(c, d ,e);
// ====================================
// OUTPUT[1,2,3,4,5,6,7,8,9,10]
// let a=[1,10];
// let aa=[2,3,4,5,6,7,8,9];
// let box=[];
// let index=0;
// for(let j=0; j<a.length-1; j++){
//     box[index]=a[j];
//     index++;
// }
// for(let i=0; i<aa.length; i++){
//     box[index]=aa[i];
//     index++;

// }
// for(let i=1; i<a.length; i++){
//     box[index]=a[i]
//     index++;
// }

// console.log(box);
// ====================================================
// MULYPLAY ALL ELEMANTS
// let arr=[[2,3,2],[6,6,7],[1,2,1]];
// let str=0;

// for(let i=0; i<arr.length; i++){
//     let c=1;
//     for(let j=0; j<arr[i].length; j++){
//     c*=arr[i][j];
    
// }
// str+=c;
// }
// console.log(str);
// ==================================================
// function num(arr){
//     let str=0;
//     for(let i=0; i<arr.length; i++){
//         let c=1;
//         for(let j=0; j<arr[i].length; j++){
//             c*=arr[i][j];
//         }
//         str+=c;
//     }
//    return str;
// }
// console.log(num([[2,3,2],[6,6,7],[1,2,1]]));
// =============================================================
// MIDDLE NUMBER PRINT
// function num(n){
//     let len=n.length;
//     let str='';
//     if(len%2===0){
//         str=n[(len/2)-1]+n[len/2];
//     }else{
//         str=n[Math.floor(len/2)];
//     }
//     return str;
// }
// console.log(num("test"));
// console.log(num("A"));
// console.log(num("testing"));
// console.log(num("middle"));
// ===========================================================
// input = a=3, b=5, c=7;
// out= 1;
// let a=2;
// let b=4;
// let c=6;
// let str="";
// let m=Math.max(a,b,c);
// for(let i=1; i<=m; i++){
//     if(a%i==0 && b%i==0 && c%i==0){
//         str=i;
//     }
    
// }
// console.log(str);
// =====================================================================
// function num(a,b,c){
//     let str="";
//     let m=Math.floor(a,b,c);
//     for(i=1; i<=m; i++){
//     if(a%i==0 && b%i==0 && c%i==0){
//         str=i;
//     }
//     }
// return str;
// }
// console.log(num(3,5,7));
// console.log(num(34,68,17));
// console.log(num(2,3,5));
// console.log(num(2,6,4));

// ==========================================================
// socs
// function num(arr){
//     let str=0;
//     for(i=0; i<arr.length; i++){
//         if(arr[i]!==-1){
//             let c=1;
//             for(let j=i+1; j<arr.length; j++){
//             if(arr[i]==arr[j]){
//                 c++;
//                 arr[j]=-1;
  
//             }
        
//             }
//             str+= Math.floor(c/2);
//         }
   
//     }
//     return str;
 
// }
// console.log(num([10,20,20,10,10,30,50,20]));
// console.log(num([50,20,30,90,30,20,50,20,90]));
// 
// ========================================================================
// let arr=[10,20,20,10,10,30,50,10,20 ];
// let str=0;
// for(let i=0; i<arr.length; i++){
//     if(arr[i]!==-1){
//     let c=1;
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i]===arr[j]){
//             c++;
//             arr[j]=-1;
//         }
//     }
//     str+= Math.floor(c/2);
//     }
// }
// console.log(str)
// ================================================================
// Array of Multiples
// let arr=[7,5];
// let box=[];
// let index=0;
// for(let i=0; i<arr.length-1; i++){
//     for(let j=1; j<=arr[1]; j++){
//       box[index]=arr[0]*j;
//       index++;
//     }
// }
// console.log(box);
// ==================================================================
// function num(arr){
//     let box=[];
//     let index=0;
//     for(let i=0; i<arr.length-1; i++){
//         for(let j=1; j<=arr[1]; j++){
//             box[index]=arr[0]*j;
//             index++;
//         }
//         return box;
//     }
// }
// console.log(num([7,5]));
// =======================================================
// function num(a,b){
//     let box1=[];
//     let index=0;
//     let c=1;
//     for(let i=0; i<a; i++){
//         let box=[];
//         for(let j=0; j<b; j++){
//             box.push(c++);
           
//         }
//         box1[index]=box;
//         index++;
//     }
//     return box1;
// }
// console.log(num(5,5));

// ================================================
// CAPITALE FIRST LATEER 
// function num(n){
//     let str="  ";
//     str= str+n[0].toUpperCase();
//     for(let i=1; i<n.length; i++){
//         if(n[i]==" "){
//            str=str+" " ;
//            str=str+n[i+1].toUpperCase();
//            i=i+1;

//         }else{
//             str=str+n[i];
//         }
//     }
//    console.log(str);
   
//     }
//     let a="i am girl";
//     (num(a))

// =====================================================
// input (4)
// out [2,2]

// function num(n){
//     let box=[]
//     let index=0;
//     let a=Math.floor(n/2);
//     let b= n-a;
//     box[index]=a,b;
//     index++;
//     box[index]=b;
//     console.log(box)
// }

// num(4)
// num(10)
// num(11)
// num(-9)
// ========================================================================
// function num (s){
//     let vol= "aeiouAEIOU"
//     let str ="";
//     for(let i=0; i<s.length; i++){
//         if(i%2==0 && vol.includes(s[i])){
//             let a= s[i].toUpperCase();
//             str+=a;
//         }else{
//             str+=s[i]
//         }
//     }
//     return str;
// }
// console.log(num("hello world"))
// ===========================================================
// let arr= [4,5,6,7,9];
// let t=9;
// let box=[];
// let index=0;
// for(let i=0; i<arr.length; i++){
//     for(let j=i+1; j<arr.length; j++){
//         if(arr[i]+arr[j]==t){
//       box[index]=[i,j]
//         }
//     }
// }
// ============================================================
// function num(n){
//  let half=n/2;
//  if(n%2==0){
//   console.log([half,half]);
  
//  }else{
//   console.log([half-0.5,half+0.5]);
  
//  }
// }

// num(4)
// num(10)
// num(-9)
// num(11)
// =============================================
// input 1729
// out=4
// let n=1729;
// let c=0;
// for(let a=1; a<=n; a++){
//   for(let b=1; b<=n; b++){
//     if(a**3+ b**3===n){
//     c++;
//     }
//     }
// }
// console.log(c);
// ========================================
// function num(n){
//   let c=0; 
//   for(let a=1; a<=n; a++){
//     for(let b=1; b<=n; b++){
//       if(a**3+b**3===n){
//         c++;
//       }
//     }
//   }
//   return c;
// }
// console.log(num(9));
// console.log(num(28));
// console.log(num(1729));
// =====================================================
// function num(n){
//     let c=[]; 
//     let index=0;
//     for(let a=1; a<=n; a++){
//       for(let b=1; b<=n; b++){
//         if(a**3+b**3===n){
//         c[index]=a,b;
//         index++;
//         }
//       }
//     }
//     return c;
//   }
//   console.log(num(9));
//   console.log(num(28));
//   console.log(num(1729));
// =================================================================
// let n=3; 
// let m=9;
// let str=""
// for(let i=1; i<=m; i++){
//     if(i**n==m){
//      str=i; 
//     break;   
//     }else{
//       str=-1; 
//     }
// }
// console.log(str);

// =======================================
// function num(n,m){
//     let str="";
//     for(i=1; i<=m; i++){
//         if(i**n==m){
//             str=i;
//             break;
//         }else{
//             str=-1;
//         }
//     }
//     return str;
        
//     }
//       console.log(num(3,27));
//       console.log(num(3,9));
//       console.log(num(4,625));
//   =============================================
        
// let a= "jyoti";
// let b="jyoti"+","+"Mahant";
// console.log(b);

// let name = "Jyoti";

// console.log(name[0]); 
// console.log(name.charAt(2)); 
// console.log(name.length);

// let a= "jyoti"
// let b="n"+a.slice(1)
// console.log(b);


// let a= "jyoti"
// let b=a.slice(0,1)+a.slice(2)
// console.log(b);

// --------------------------------------------------
// function num (s){
//         let vol= "aeiouAEIOU"
//         let str ="";
//         for(let i=0; i<s.length; i++){
//             if( vol.includes(s[i])){
//                 let a= s[i].toUpperCase();
//                 str+=a;
//             }else{
//                 str+=s[i]
//             }
//         }
//         return str;
//     }
//     console.log(num("hello world"))
    

// ----------------------------------

// obj={
//     a:2,
//     b:3,
//     c:4,
// }
// obje={
//     d:5,
//     e:6,
// }
// let a={...obj,...obje}
// console.log(a);
// ----------------------------------------

// function strbr(str) { 
//     let a = [];
//     let p = {
//         ')': '(',
//         '}': '{',
//         ']': '['
//     };

//     for (let i = 0; i < str.length; i++) {
//         let ch = str[i]; 

//         if (ch === '(' || ch === '{' || ch === '[') {
//             a.push(ch);
//         } else if (ch === ')' || ch === '}' || ch === ']') {
//             if (a.pop() !== p[ch]) {
//                 return "no";
//             }else{
//                 return "yes";
//             }
//         }
//     }

// }

// console.log(strbr("}{")); 
// console.log(strbr("(){}[]")); 
// console.log(strbr("{[()]}")); 
// console.log(strbr("{[(])}")); 
// ========================================================

// let n="i love programming in javascript";
// let c=0;
// let str="";
// let maxcount=0;
// let l="";
// for(let i=0; i<n.length; i++){
//     if(n[i]===" "){
//         if(c>maxcount){
//             maxcount=c;
//            l=str;
//         }
//     c=0;
//     str="";
// }  else{  
//     c++;
//     str+=n[i];
// }  
// }

// console.log(l);
// -------------------------------------------
// let a= [1,2,3,4,5,6,7];

// let i=0;
// while(a[i]!==undefined){
//     i++;
// }
// console.log(i);
// ------------------------------------------------
// let a="i am jyoti";
// let b= a.split(" ");
// let box=[];
// let index=0;
// for(let i=b.length-1; i>=0; i--){
// box[index]=b[i];
// index++;

// }

// console.log(box.join(" "));
// --------------------------------------------------------
// function num(s){

// let r={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
// let str=0;

// for(let i=0; i<s.length; i++){
//     let first=r[s[i]];
//     let second=r[s[i+1]];

//     if( first< second){
//         str=str-first;
//     }else{
//         str=str+first;
//     }
// }
// return str;
// }
// console.log(num("IX"));     
// console.log(num("XL"));     
// console.log(num("MCMIV"));
// console.log(num("II"))
// ========================================================================
// OUTPUT- P=1,R=2 O=1,G=2 A=1 M=2 I=1 N=1

// let a="programming".split("");
// let str="";
// for(let i=0; i<a.length; i++){
//     if(a[i]!==-1){
//     let count = 1;
//     for(let j=i+1; j<a.length; j++){
//         if(a[j]===a[i]){
//             count++;
//             a[j]=-1;
//         }
      
//         }
//         str+=a[i];
//         str+="=";
//         str+=count;
//         str+=" ";
    
//     }
 
// }
    
// console.log(str)
// =================================================================
// OUTPUT-a3b2c1

// let arr="aaabbc".split("");
// let str=" ";
// for(let i=0; i<arr.length; i++){
//     if(arr[i]!==-1){
//         let c=1;
//         for(let j=i+1; j<arr.length; j++ ){
//             if(arr[j]===arr[i]){
//                 c++;
//                 arr[j]=-1;
//             }
//         }

//         str+=arr[i];
//         str+=c;
//     }
// }
// console.log(str)
// ========================================================================


// let obj={
//     a:1,
//     b:2,
//     c:3,
// }
// let obje={
//     d:4,
// }
// Object.assign(obj,obje)
// console.log(obj)
// ================================================================
// let arr=["a","ab","abc","b","bc","c"];
// let str="";
// for(let i=0; i<arr.length; i++){

//     str+=arr[i]
// }
// console.log(str.split(" "))
// ==========================================================
// not complete
// let s="aaabb";
// let k=3;
// let c=0;
// for(let i=0; i<s.length; i++){
//     for(let j=i+1; j<s.length; j++){
//         if(s[i]==s[j]){
//             c++;
//         }
//     }

// }

// console.log(c)
// -----------------------------------------------------
// not complete
// let n=["codeleet"]
// let N={c:4,o:5,d:6,e:7 , l:0,e:1 , e:2, t:3}
// let str="";
// let m=n[0];
// for(let i=0; i<n.length; i++){
//     for(j=1;j<N.length; j++){
//         if(n[i]<n[j]){
//             str+=N[n[i]];
//         }else{
//             str+=N[n[j]];
//         }
//     }
    
// }
// console.log(str)

// =====================================================
// function num(s, indices) {
//     let res = [];
//     for (let i = 0; i < s.length; i++) {
//         res[indices[i]] = s[i]; 
//     }
//     return res.join(""); 
// }

// console.log(num("codeleet", [4,5,6,7,0,1,2,3])); 
// console.log(num("aiohn", [4,1,3,0,2])); 

// ==========================================================
// function num(n){

// let s="";
// let t=[];
// let ind=0;
// let index=0;
// for(let i=0; i<n.length; i++){
//     if(n[i]==0){
//         s=n[i];
    
//     }else{
//         t[index]=n[i];
//         index++;
//     }
// t.push(s)
// }
// return t;
// }

// console.log(num([1,2,0,0,4,0,5]))
// ====================================================================

// let arr=[2,4,6,8,12]
// let s=[]
// let t=[]
// for(let i=0; i<arr.length; i++){
//     s=arr[i-1]+arr[i];
//     t.push(s)

// }
// console.log(t)
// =====================================

// function num(a){
//     let s=a.sort();
//     let b=[];
//   let arr=[...new Set(s)];
//      for(let i=0; i<a.length; i++){
//         if(a[i]===a[i+1]){
//             b.push(a[i])
//         }
//      }
// for(let i=0; i<arr.length-1; i++){
//     if(arr[i]+1===arr[i+1]){

//     }else{
//         b.push(arr[i]+1)
//     }
// }

//     console.log(b);
// }
// num([3,1,3]);
// num([4,3,6,2,1,1]);
// num([4,3,6,2,1,1, 3,8]);

// ==============================================
// let arr=[-2,0,3,-5,2,-1];
// let index=[2,3]
// let sum=0;
// let s=0;
// let t=[];
// for(let i=0; i<arr.length; i++){
//     s=s+arr[i];
//     t.push(s);

//     if(i>=index[0] && i<=index[1]){

//         sum=sum+t[i]
    
//     }
// }
// console.log(sum)
// ====================================================

// difference array

// let arr=[10,10,10,10,10];
// let diff=[0,0,0,0,0]
// diff[1]+=5;
// diff[4]-=5;
// for(let i=1; i<arr.length; i++){
//     diff[i]+=diff[i-1];
// }
// for(let i=0; i<arr.length; i++){
//     arr[i]+=diff[i]
// }
// console.log(diff);

// =============================================

// function num(n){

//     let c=0;

//     if(!n. includes(1)){
//         c=0;
//     }

//     let f=n.indexOf(1);
//     let l=n.lastIndexOf(1)


//     for(let i=f; i<=l; i++){
//         if(n[i]===0){
//             c++;
//         }
//     }
//     return c;
// }
// console.log(num([0,0]))
// console.log(num([1,0,1]))
// console.log(num([0,1,1,0]))
// console.log(num([0,1,0,0,0,1,0,0,1,1]))

// ===========================================================
// function sumOfSubstrings(s) {
  //   let sum = 0;
  
  //   for (let i = 0; i < s.length; i++) {
  //     let num = "";
  //     for (let j = i; j < s.length; j++) {
  //       num += s[j];      
  //       sum += Number(num);
  //     }
  //   }
  
  //   return sum;
  // }
  
  // console.log(sumOfSubstrings("421"));
  // console.log(sumOfSubstrings("6759")); 

  
  // ==========================================================

//  function num(a){
//   let b=1;
//   let c=3;
//   let p=[]
//   let d=2;
//   let e=4;
//   let box=[];

//   for(let i=0; i<a.length; i++){
//     if(i>=b && i<=c){
//       p.push(a[i]+5)

//     }else{
//       p.push(a[i])
//     }
//   }
//   for(let i=0; i<p.length; i++){
//     if(i>=d && i<=e){
//       box.push(p[i]+2)
//     }else{
//       box.push(p[i])
//     }
//   }
//   return box;


//  }
//  console.log(num([0,0,0,0,0]))
// =================================================
// function num(a){

//   let b=0;
//   let c=5;
//   let box=[];

//   for(let i=0; i<a.length; i++){
//     if(i>=b && i<=c){
//       box.push(a[i]+10)

//     }else{
//       box.push(a[i])
//     }
    

//   }
//   return box;

// }
// console.log(num([0,0,0,0,0,0,0,0,0,0]))
// ======================================================
// function num(a){
//   let b=1;
//   let c=2;
//   let box=[];
//   for(let i=0; i<a.length ; i++){
//     if(i>=b && i<=c){
//       box.push(a[i]-5);
//     }else{
//       box.push(a[i])
//     }
//   }
//   return box;
// }
// console.log(num([20,20,20,20]))
// =====================================================

// diffrence array

// function diffranceArray(a,updates){
//   let diff= new Array(a.length);
//  diff[0]=a[0]
//   for(let i=1; i<a.length; i++){
//     diff[i]=a[i]-a[i-1]

//   }

//   for(let[l,r,val]of updates){
//     diff[l]+=val;
//     if(r+1<a.length){
//       diff[r+1]-=val
//     }
//   }

//   let result=new Array(a.length);
//   result[0]=diff[0];
//   for(let i=1; i<a.length; i++){
//     result[i]=result[i-1]+diff[i]
//   }
//   return result;
  

// }


// console.log(diffranceArray([2,3,4,5,6,4],[[2,4,2],[3,5,-2]]));


// =====================================================================

// let amount = 52845;
// let notes = [2000, 500, 200, 100, 20, 1];
// let totalNotes = 0;

// for (let i = 0; i < notes.length; i++) {
//   let noteCount = Math.floor(amount / notes[i]);
//   totalNotes += noteCount;
//   amount = amount % notes[i];
// }

// console.log( totalNotes);
// =====================================

// not complete
// function num(s, k) {


//   let c=1;
//   let p="";
//   let count=0;
//   for(let i=0; i<s.length; i++){
//     for(let j=i+1; j<s.length; j++){
//         if(s[i]===s[j]){
//          p+=s[i]
//          s[j]=-1;
//         }
//     }
//     }
//     for(let i=0; i<p.length; i++){
//         if(p[i]==p[i+1]){
//         c++;
      
//         }else  if(c>=k){
//         count+=c;
//         c=1;
//         }else{
//          c=1;
//         }
        
//     }
 
//     return count;
// };

// console.log(num("aaabb",3));
// console.log(num("ababbc",2));
// ===============================================================

// function num(a1,a2){
// let s="";
// for(let i=a1.length; i>=0; i--){
// s+=a1[i];
// }
// return s;
// }
// console.log(num([2,4,3],[5,6,4]));
// ==========================================================================
// not solve 
// function nums(arr){
//   let a =arr.sort()
//   let c=0;
//   let s=0;
//   let p=[];
//   let index=0;
//   let count=0;
//   for(let i=0; i<a.length; i++){
//     if(a[i]!=a){
//        for(let j=i+1; j<a.length; j++){
//       if(a[i]==a[j]){
//         c++;
//         p[index]=a[i]=count;
//         index++;
//         a[j]=a;
//         a[i]=a;
        
//       }
//     }
//     }
   
//   }

//   return p;





  

// }

// console.log(nums([1,3,2,2,5,2,3,7]));
// console.log(nums([1,2,3,4]));
// console.log(nums([1,1,1,1]));

// console.log(nums([1,3,2,2,5,5, 5,2,3,7]));



// ========================================================================
// function num(s, k) {
//   s = s.split(""); 
//   let p = 0;

//   for (let i = 0; i < s.length; i++) {
//     if (s[i] !== -1) {

//       let count = 1;

//       for (let j = i + 1; j < s.length; j++) {
//         if (s[i] === s[j]) {
//           count++;
//           s[j] = -1;   
//         }
//       }
//       if(count>=k){
//         p=p+count;
//       }

//     }
//   }

//   return p;
// }

// console.log(num("aaabb", 3));    
// console.log(num("ababbc", 2));   
// console.log(num("abbaaabbc", 2));   
// console.log(num("ababbcccbbb", 2));   


// ==================================================

let str = "ababbbcbba";

for (let i = 0; i < str.length; i++) {

    let sub = "";   // empty string to build substring

    for (let j = i; j < str.length; j++) {

        sub = sub + str[j];  // character by character add karna

        console.log(sub);    // print karo
    }
}



