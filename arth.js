// let x = 10,y=10,z=10;
// let sume = x+y+z;
// let avg ;
// avg=sume/3;
// let vag ;
// vag=avg*3;
// console.log(vag);

// ==================================
// let x=20,y=20,z=20;
// let sume = x + y + z;
// let avg;
// avg = sume/4;
// console.log(avg);
// =============================

// let a=10,b=5;
// let sum=a-b;
// console.log(sum);
// =====================

// let n=4;
// let a=n/2;
// b=a/2;
// c=b%4;
// d=c*2;
// e=d*2;
// f=e*2;
// console.log(f);
// let n=5;
// for(let i = 1; i <= n; i++){
//     let str = '';
//     for(let j = 1; j <= n; j++){
//         str += j;
//         str += ' '
//     }
//     console.log(str);
// }
// ========================================

// let n=5;
// for(i=1;i<=n; i++){
//     let str="";
//     for(j=1;j<=i;j++){
//          str +=j;
//     }
//     console.log(str)
// }

// ==================================
// let a=8,b=4;
// let sum=a-b;
// console.log(sum);

// let x=5,y=5,z=2;
// let sum=x+y+z;
// let avg=sum/3;
// let v=avg*3;
// console.log(v);
// =========================

// let x=30,y=10,z=20;
// let sum =x+y+z;
// let avg=sum/4;
// console.log(avg);

// ==========================

// let n=90;
// a=n//2;
// b=a//2;
// c=b%4;
// d=c*2;
// e=d*2;
// f=e*2;
// console.log(f);
// =========================
// let n=158,c=0,b=n;
// while(b>0){
//     r=b%10;
//     c++;
//     b=Math.floor(b/10);
// }let sum=0 , s=n;
// while(s>0){
//     r=s%10;
//     sum=sum+r**c
//     s=Math. floor(s/10);
    
// } if(sum==n){
//     console.log("yes");
// }else{
//     console.log("no");
// }
// ======================================

// let n=5;
// let a=0,b=1,c=0;
// for(let i=1;i<=n;i++){
//     console.log(c);
//     c=a+b
//     a=b
//     b=c
    
// }

// ==================================
// let a=[6,7,5,3,6];
// let i = 0;
// while(i < a.length){
//     if(a[i] != -1){
//         let j = i + 1;
//         let c = 1;
//         while(j < a.length){
//             if(a[i] == a[j]){
//                 c++
//                 a[j] = -1;
//             }
//             j++
//         }
//         console.log(`${a[i]} - ${c}`);
        
//     }
//     i++
// }

// =====================================================
// let a=2, b=3;
// a=a+b;
// b=a-b;
// a=a-b;
// console.log(a,b);

// let f=0;
// let c=30;
// f=9*c/5+32;
// console.log(f);
// ===============================

// let arr= [4,6,5,9,11];
// for(let i=0;i<arr.length;i++){
//     let temp=0;
//     for(let j=i+1;j<arr.length;j++){
//      if(arr[j]<arr[i]){
//         temp=arr[i];
//         arr[i]=arr[j];
//         arr[j]=temp;
//         j++;
//      }
//     }
// }console.log(arr);
// ==================================

// let arr=[[4,3,5],[7,5,8]];
// function sortarray(arr){
//     for(let i=0;i<arr.length;i++){
//         let temp;
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[i] > arr[j]){
//                 temp=arr[i];
//                 arr[i]=arr[j];
//                 arr[j]=temp;
//             }
//         }
    
// }
// return (arr);

// }

// for(let i = 0;i < arr.length;i++){
//     arr[i] = sortarray(arr[i]);
// }

// console.log(arr);
// ================================================

// let arr=[1,1,2,3,3,4,4];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==-1){
//         for(let j=i+1;j<arr.length;j++){
//          if(arr[i]==arr[j]){
//             console.log((arr[i]));
//             arr[j]=-1;
//             arr[i]=-1;
//             break;
//          }
//         }
//     }
// }
// =========================================================


// let arr1=[1,2,3];
// let arr2=[4,5];
// let i=0;
// let j=0;
// let result=[];
// while(i<arr1.length && j<arr2.length){
//     if(arr1[i]<arr2[j]){
//      result.push(arr1[i]);
//      i++;
//     }else{
//         result.push(arr2[j]);
//         j++;
//     }
// }while(i<arr1.length){
//     result.push(arr1[i]);
//     i++;
// }while(j<arr2.length){
//     result.push(arr2[j]);
//     j++;
// }
// console.log(result);
// =====================================================

// let n=4;
// let str="";
// for(let i=1; i<=n;i++){
//     for(let j=1; j<=i; j++){
//         str+=">";
//         console.log(str);
//         break;
//     }
// }

// ========================================================
// FREQUENCY

// let arr=['a','b','a','c','d','a'];
// let ans="";
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==-1){
//         let count=1;
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[i]==arr[j]){
//                 count++;
//                 arr[j]=-1;
//             }
//         }
//         ans+=arr[i];
//         ans+=":";
//         ans+=count;
//         ans+=","
//     }
// }
//    console.log(ans) ;

// =========================================================
// let str="hello";
// let ans="";
// let count=1;
// for(let i=0;i<str.length;i++){
//     if(str[i]===str[i+1]){
//         count++;
//     }else{
//         ans+=str[i];
//         ans+="=";
//         ans+=count;
//         count=1;

//     }
    

// }
// console.log(ans);

// ============================================

// let n=5;
// let str="";
// for(let i=1;i<=n;i++){
//     if(n%i==0){
//         for(let j=1; j<=n; j++){
//            if(n%j==0) {
//             str+="*"
//            }else{
//             str+=" ";
//            }

           
//         }
        
//     }if(i%2==0){
//         for(let a=1;a<=n;a++){
//             if(a%2==0){
//                 str+=" ";
//             }else{
//                 str+="*";
//             }
//         }
//     }else{
//         for(let t=1;t<i;t++){
//             str+=" ";
//         }
//         for(let p=1; p<i-1;p++){
//             str+="*";
//         }
//         for(let b=1; b<i; b++){
//             str+=" ";
//         }
//     }
// }
//        console.log(str) ;

// ================================================
  

// let arr=[1,2,3,4];
// let sum=[];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//    sum.push(arr[i]);
//     }
// }
// console.log(sum);


  

