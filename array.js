
// INPUT=[1,2,3,4,5]
// OUTPUT=[1,2,3,4,5]

// let arr=[1,2,3,4,5];
// let str=[];
// let index=0;
// for(let i=0;i<arr.length;i++){
//     str[index]=arr[i];
//     index++;
// }
// console.log(str);
// ==========================================

// input=[1,2,3,4,5]
// output=[5,4,3,2,1]
// let arr=[1,2,3,4,5];
// let str=[];
// let index=0;
// for(let i=arr.length-1;i>=0;i--){
// str[index]=arr[i];
// index++;
// }
// console.log(str);
// =============================================
//  TARGET
// let arr=[1,2,3,4,5];
// let T=3;
// let str=[];
// let index=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]==T){
//       str[index]=arr[i];
//     }
//         i++;
//     }
//    console.log(str);
// =============================================

// DUBLICATE
// let arr=[1,2,3,2,4,3];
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

// =============================================
// FREQUENCY

// let arr=[1,2,3,2,4,3];
// let str="";
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==-1){
//         let count=1;
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[j]==arr[i]){
//                 count++;
//                 arr[j]=-1;
//     }
//            }
        
//         str+=arr[i];
//         str+="=";
//         str+=count;
//         str+=" ";
//     }
// }console.log(str);
// ====================================================
// MERGE
// let arr1=[1,2,5,6];
// let arr2=[3,4,7];
// let i=0;
// let j=0;
// let str=[];
// let index=0;
// while(i<arr1.length && j<arr2.length){
//     if(arr1[i]<arr2[j]){
//         str[index]=arr1[i];
//         index++;
//         i++;
//     }else{
//         str[index]=arr2[j];
//         index++;
//         j++;
//         }
// }
// console.log(str);
// ===================================================
// PATERN

// let arr=[2,3,5,2,1];
// let str=[];
// let index=0;
// let i=0;
// while(i<arr.length){
//     let sum="";
//     let j=0;
//     while(j<arr[i]){
//         sum+=">";
//         j++;

//     }
//     str[index]=sum;
//     index++;
//    i++;
//      }
    

    
// console.log(str);