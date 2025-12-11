// input= 5,2
// out= 6,3


// function sabsePaas3SeDivideWala(n){
// if(n%3==0){
// return n;
// }
// let niche=n-1;
// let uper=n+1;
// while(true){
//     if(niche%3==0){
//         return niche;
//     }
   
//     if(uper%3==0){
//         return uper;
      
//     }
//     niche--;
//     uper++;
// }
   
// } 
// console.log(sabsePaas3SeDivideWala(5));
// console.log(sabsePaas3SeDivideWala(2));
// ===========================================================

// let input="";
// process.stdin.on("data",function(chunk){
//     input+=chunk;
// });
// process.stdin.on("end",function(){
//     let [x,y]=input.trim().split(" ").map(Number);
//     let A=(x*4)+1;
//     let B = (y*3);
//     let C = A+B;
//     let p = Math.floor(C/8);
//     let q=p+1;
//     console.log(q);
// });
//   =================================================

// function n(x,y){

//     let a=x*4+1;
//     let b= y*3;
//     let c= a+b;
//     let d= (c-c%8)/8;
//     let e=d+1;
// return e;

// }
// console.log(n(2 ,0));
// console.log(n(0 ,4));
// console.log(n(100 ,100));
// ===========================================
// function num(n){
//     let p=(n % 3 === 0) ? 0:1;
//     console.log(p);
// }

// num([8])
// ========================================
// function num(n){
// let sum=1;
// let box=[];
// let index=0;
// let j=1;
// while(sum<=n){
//     box[index]=sum;
//     index++;
//     sum=j*j;
//     j++;
// }
// let a=Math.max(...box);
// console.log(a);
// }
// num(10)
// num(48)
// ===========================================
// let x=1;
// let y=3;
//     let c=" ";
//     c=Math.abs(x-y);
//     console.log(c);
    
// ============================================

// function num(A,B){

//     let c= A*B;
//     let d="";
//     if(A<B){
//      d=c-A;
//     }else{
//         d=c-B;

//     }
//     return d;
// }

// console.log(num(100,5));
// ========================================================
// function num(N,X,Y){

//     let a=Math.floor(Y/X);
//     let c=0;
//     while(N>0){
//         c++;
//         N=N-a;
//     }
//     return c;
// }
// console.log(num(6,4,6))
// console.log(num(4,1,3))
// ============================================================
// let input = "";
// process.stdin.on("data", function (chunk) {
//   input += chunk;
// });

// process.stdin.on("end", function () {
//   let lines = input.trim().split('\n');
//   let T = Number(lines[0]);
//   let lineIndex = 1;

//   for (let t = 0; t < T; t++) {
//     let n = Number(lines[lineIndex]);
//     let prices = lines[lineIndex + 1].trim().split(" ").map(Number);
//     lineIndex += 2;
    
    
//     let c=1;
//     let a=prices[0]%2;
//     for(let i=0; i<prices.length; i++){
//         let b=prices[i]%2;
//         if(b!==a){
//             c++;
//             a=b;
//         }
//     }
    
//     console.log(c)
// }
// });
// ======================================================================

// function num(arr){
//     let c=1;
//     let a=arr[0]%2;
//     for(let i=0; i<arr.length; i++){
//         let b=arr[i]%2;
//         if(a!==b){
//             c++;
//             a=b;
//         }
//     }
//     return c;
// }
// console.log(num([1,1,2,6,3]))
// console.log(num([100,1,98,97]))
// console.log(num([5]))
// ========================================================
// function num(X,H){
//     let str=0;
//     if(X===4){
//         str=H;

//     }else{
//         let c=X-4;
//         str=H+24*c;
//     }
//     return str;
// }
// console.log(num(5,10))
// console.log(num(4,18))
// console.log(num(10,2))
// ==========================================================
// function num(n) {
//     let ans;
//     let b = 0;

//     if (n % 3 === 0) {
//         ans = (n / 3) * 5;
//         b = ans;
//     } else if (n % 3 === 1) {
//         ans = ((n / 3) - 1) * 5;
//         let d = (1+3)*2; 
//         b = ans + d;
//     } else if (n % 3 === 2) {
//         ans = Math.floor(n / 3) * 5;
//         let d = 4; 
//         b = ans + d;
//     }

//     return b;
// }

// console.log(num(2))  
// console.log(num(3))  
// console.log(num(5))  
// console.log(num(8))  
// =========================================================
// function num(n){
// let ans;

// if (n % 3 === 0) {
//     ans = (n / 3) * 5;
// } else if (n % 3 === 1) {

//     ans = ((n - 4) / 3) * 5 + 8;
// } else { 
//     ans = ((n - 2) / 3) * 5 + 4;
// }
// return ans;

// }
// console.log(num(2));
// console.log(num(3));
// console.log(num(5));
// console.log(num(8));
// ==========================================================

// function num(r,b){
//     let c=0; let t=0;
//     if(r>b){
//         t=r-b;
//         c=b*5+t*1
//     }else{
//         t=b-r;
//         c=r*5+t*2;
//     }
// return c;
// }
// console.log(num(3,4))
// console.log(num(2,1))
// ======================================================
// function num(n){
//     let s=0;
    
//         if(n==1){
//          s=200;
//         }else{
//             s=n*100;
        
//     }
//     return s;
// }
// console.log(num(1))
// console.log(num(3))
// console.log(num(4))
// console.log(num(5))
// console.log(num(6))
// ======================================================
// let input = "";
// process.stdin.on("data", function (chunk) {
//   input += chunk;
// });
// process.stdin.on("end", function () {
//   let lines = input.trim().split('\n');
//   let T = Number(lines[0]);
//   let lineIndex = 1;

//   for (let i = 0; i < T; i++) {
//     let n = Number(lines[lineIndex]); 
//     let p = lines[lineIndex + 1].trim().split(' ').map(Number); 
//   let a=0;
//   let b=[];
//     let s=0
//     let t=[]
//     let d=[]
//     let sum="";
//     for(let i=0; i<p.length; i++){
//         s=s+p[i]
//         t.push(s)
        
//     }
//     p.reverse()
//     for(let i=0; i<p.length; i++){
//         a=a+p[i]
//         b.push(a)
        
//     }
//     b.reverse()
    
//     for(let i=0; i<t.length; i++){
//         sum=t[i]+b[i]
//         d.push(sum)
        
//     }
// let c=Math.min(...d)
// let index=d.indexOf(c)

//      console.log(index+1)
//     lineIndex += 2;
    
//   }
   
// });
// ---------------------------------------------------------------------
// let input = "";
// process.stdin.on("data", function (chunk) {
//   input += chunk;
// });
// process.stdin.on("end", function () {
//   let lines = input.trim().split('\n');
//   let T = Number(lines[0]);
//   let lineIndex = 1;

//   for (let i = 0; i < T; i++) {
//     let n = Number(lines[lineIndex]); 
//     let p = lines[lineIndex + 1].trim().split(' ').map(Number); 
//   let a=0;
//   let b=[];
//     let s=0
//     let t=[]
//     let d=[]
//     let sum="";
//     for(let i=0; i<p.length; i++){
//         s=s+p[i]
//         t.push(s)
        
//     }
//     p.reverse()
//     for(let i=0; i<p.length; i++){
//         a=a+p[i]
//         b.push(a)
        
//     }
//     b.reverse()
    
//     for(let i=0; i<t.length; i++){
//         sum=t[i]+b[i]
//         d.push(sum)
        
//     }
// let c=Math.min(...d)
// let index=d.indexOf(c)

//      console.log(index+1)
//     lineIndex += 2;
    
//   }
   
// });
// ===============================================
// your code goes here
// let input="";
// process.stdin.on("data",function(chunk){
//     input+=chunk;
// });
// process.stdin.on("end",function(){
//     let lines = input.trim().split('\n');
//     let T=Number(lines[0]);
//    let lineIndex=1;
//     for(let i=0;i<T; i++){
      
//   let [N,K]=lines[lineIndex].trim().split("").map(Number);
//   let s=lines[lineIndex].trim().split(" ").map(Number);
  
 
//   let c=0;
//   let b="";
//   let d=0;
//  let a=1;
 
//  for(let i=0;i<s.length; i++){
//      a=a*s[i];
   
//  if(a<60){

//      b=0;
//      d=a;

//  }else{
//      b=Math.floor(a/60);
//      d=a%60;


//  }

//  }
  
//       console.log(b, d)
//       lineIndex+=1;
//     }
// });
//   ==================================================
// your code goes here
// let input="";
// process.stdin.on("data",function(chunk){
//     input+=chunk;
// });
// process.stdin.on("end",function(){
//     let [A,B] = input.trim().split(' ').map(Number);
//     let a=A+B;
//     let b=180-a;
//     console.log(b)
    
// });
//   ============================================///
// your code goes here
// let input="";
// process.stdin.on("data",function(chunk){
//     input+=chunk;
// });
// process.stdin.on("end",function(){
//     let S = input.trim();
   
//       if(S.length===3){
//           if(S[0]===S[2] && S[1]==="w"){
//               console.log("Cute");
//           }else{
//               console.log("No");
//           }
//       }
    
   
// });
//   ==================================================
// your code goes here
// let input = "";
// process.stdin.on("data", function (chunk) {
//     input += chunk;
// });
// process.stdin.on("end", function () {
//     let lines = input.trim().split("\n");
//     let T = Number(lines[0]);
//     let lineIndex = 1;

//     for (let t = 0; t < T; t++) {
//         let [N, K] = lines[lineIndex].trim().split(" ").map(Number);

        
//         let ans = Math.min(N - K, K);

//         console.log(ans);
//         lineIndex++;
//     }
// });
// ================================================================
// your code goes here
// let input = "";
// process.stdin.on("data", function (chunk) {
//     input += chunk;
// });
// process.stdin.on("end", function () {
//     let lines = input.trim().split("\n");
//     let T = Number(lines[0]);
//     let lineIndex = 1;

//     for (let t = 0; t < T; t++) {
//         let [X, Y] = lines[lineIndex].trim().split(" ").map(Number);

//         let groups = (X + Y) / 3;
//         let ans = Math.min(Y, groups) + groups;

//         console.log(ans);
//         lineIndex++;
//     }
// });

// =========================================
// reverse word in centece

// function num(a){

//   let s="";
// for(let i= a.length-1; i>=0; i--){
//   s+=a[i]

// }
// return s;

// }
// console.log(num("hello jyoti"))
// ===============================================
// / reverse word in centece

// function num(a){

// let ar=a.split(" ");
// let box=[]

// for(let arr of ar){
//     let str="";
//     for(let j=arr.length-1; j>=0; j--){
//         str+=arr[j];
//     }
//     box.push(str);
// }
// return box.join(" ");

// }
// console.log(num("hello jyoti"))
// ==================================================
// function num(arr,brr){

//     arr.sort((a,b)=>b-a);
//     let total=0;

//     for(let i=0; i<brr; i++){
//         total+=arr[i];
//     }
//     return total;

// }
// console.log(num([1,100,5],[3]))
// console.log(num([1,100,5],[1]))
// console.log(num([9,2,5,8],[2]))
// =======================================================
// function num(a){

//     let box=[];
//     let b=[];
//     let sum=0;
//     for(let i=0; i<a.length; i++){
//         if(a[i]==1){
//             box.push(a[i])
//         }else{
//             b.push(a[i])
//         }
//     }
//     if(box.length<=b.length){
//         sum=box.length+box.length;

//     }else{
//         sum=b.length+b.length;
//     }
//     return sum;
// }
// console.log(num([1,0,1,0,1,0]))
// console.log(num([1,0]))
// console.log(num([0,0,1,1]))
// console.log(num([1,0,1,0,1,0,0]))
// console.log(num([1,0,1,0,1,1]))
// console.log(num([0,0,0,0]))
// =================================================
// check Palindrom in word

// function num(a){

//     let box="";
//     let index=0; 
//     for(let i=a.length-1; i>=0; i--){
//         box+=a[i]
//     }
//     if(a===box){
//         index=true;
//     }else{
//         index=false;
//     }
//     return index;
// }
// console.log(num("javascript"))
// console.log(num("nan"))
// ====================================================
// function num(A,B,C){
//     let a=B*C;
//     let b=A-a;

//     console.log(b);

// }

// num([100],[5],[2]);
// num([10],[5],[2]);
// num([100],[5],[2]);
// // =============================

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

// ====================================================
// let input = "";
// process.stdin.on("data", function(chunk) {
//     input += chunk;
// });

// process.stdin.on("end", function() {
//     input = input.trim().split('\n');
//     let T = parseInt(input[0]);

//     for (let i = 1; i <= T; i++) {
//         let [X, Y] = input[i].split(' ').map(Number);

//         let m = [];
//         let sumEven = 0;
//         let sumOdd = 0;

    
//         for (let num = X; num <= Y; num++) {
//             if (num % X === 0) {
//                 m.push(num);
//                 if (num % 2 === 0) {
//                      sumEven += num;
//                 }else{
//                  sumOdd += num;  
//                 }
//                 }
              
              
//             }
        

//         console.log(sumEven >= sumOdd ? "YES" : "NO");
//     }
// });


// ================================================
// your code goes here
// 	let input="";
// 	process.stdin.on("data",function(chunk){
// 	    input+=chunk;
// 	});
// 	process.stdin.on("end",function(){
// 	    let lines = input.trim().split('\n');
// 	    let T=Number(lines[0]);
// 	    let idx=1;
// 	    for(let i=0;i<T;i++){
// 	        let N=Number(lines[idx++]);
// 	        let arr=lines[idx++].split('').map(Number);
	        
// 	        let c=0;
// 	        for(let i=0; i<arr.length; i++){
// 	            if(arr[i]===0){
// 	                c++;
// 	            }else{

// 	               break; 
// 	            }
// 	        }
	        
	        
// 	        console.log(c)
	      
// 	    }
	        
	    
	    
// 	});
	  
//     input like :-
// 4
// 3
// 000
// 2
// 11
// 5
// 10100
// 4
// 0100

// ======================================================
// your code goes here
// let input="";
// process.stdin.on("data",function(chunk){
//     input+=chunk;
// });
// process.stdin.on("end",function(){
//     let lines = input.trim().split('\n');
//     let T=Number(lines[0]);
    
//     let idx=1;
//     for(let i=0; i<T; i++){
//         let [W,P,K]=lines[idx++].split(' ').map(Number);
        
//         let a=0, b=0, c=0, d=0, e=0;
        
   
//         if(K <= W){
//             e = K * 2;     
//         } 
      
//         else {
//             b = K - W;     
//             c = b * 1;     
//             d = W * 2;     
//             e = c + d;    
//         }
        
//         console.log(e);
//     }
// });

// input like:-
// 4
// 4 5 6
// 4 5 2
// 6 3 9
// 3 3 3

// ============================================================

