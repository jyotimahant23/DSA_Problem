// 1.Math.round()
// Rounds a number to the nearest integer.

// console.log(Math.round(4.5));

// console.log(Math.round(4.4));

// ============================================

//  2. Math.ceil()
//  Rounds a number up to the next integer.

// console.log(Math.ceil(4.0));
// console.log(Math.ceil(4.1));
// console.log(Math.ceil(4.-2));
// console.log(Math.ceil(4.5));
// =====================================

// 3:-Math.floor()
// Rounds a number down to the previous integer
// console.log(Math.floor(4.9));
// console.log(Math.floor(4.0));
// console.log(Math.floor(-4.1));
// =====================================

// 4:-Math.pow(x, y)
// Returns x to the power of y.
// console.log(Math.pow(4,3));
// console.log(Math.pow(4,2));
// console.log(Math.pow(2,3));
// ==============================================

// 5.Math.sqrt(x)
// Returns the square root of a number

// console.log(Math.sqrt(16));
// console.log(Math.sqrt(9));
// =========================================
// 6.Math.abs(x)
// Returns the absolute (positive) value.

// console.log(Math.abs(-8));
// console.log(Math.abs(1))
// console.log(Math.abs(-5))
// ============================================

// 7. Math.min(a, b, ...)
// Returns the smallest number.

// console.log(Math.min(2,3,5))
// console.log(Math.min(2,3,1))
// console.log(Math.min(2,1,5))
// ==============================================

// 8. Math.max(a, b, ...)
// Returns the largest number

// console.log(Math.max(2,3,9))
// console.log(Math.max(2,10,9))
// console.log(Math.max(11,3,9))
// ==============================================

// 9. Math.random()
// Returns a random number between 0 (inclusive) and 1 (exclusive).

// console.log(Math.random(4))
// ==========================================

// 10.ath.trunc()
// Removes the decimal part.

// console.log(Math.trunc(4.1))
// =====================================
// let a= 4.5;
// let b=Math.round(a);
// console.log(b);
// ==============================================

obj = [
    {
        "id": 1,
        "name": "Aadarsh Kumar",
        "age": 22,
        "email": "aadarsh@example.com",
        "state": "Delhi"
    },
    {
        "id": 2,
        "name": "Riya Sharma",
        "age": 21,
        "email": "riya.sharma@example.com",
        "state": "Bangalore"
    },
    {
        "id": 3,
        "name": "Rahul Verma",
        "age": 23,
        "email": "rahul.verma@example.com",
        "state": "Mumbai"
    },
    {
        "id": 4,
        "name": "Sneha Gupta",
        "age": 20,
      
        "state": "Jaipur"
    },
    {
        "id": 5,
        "name": "Aman Singh",
        "age": 24,
       
        "state": "Jaipur"
    }
]

for (let i = 0; i < obj.length; i++) {
    // obj[i].cuntry = "india"
    // console.log(obj[i])

    // if(obj[i].state=== "Jaipur"){
    //     console.log(obj[i])
    // }

    // if(obj[i].email){
    //     console.log(obj[i])
    // }

    // if(obj[i].email){

    // }
    if(!obj[i].email){
        obj[i].age=50;
        console.log(obj[i])
    }


}

//   console.log()