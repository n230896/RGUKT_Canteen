// Practical Activities 
// 1. Create variables to store the canteen name, food item, price and quantity. 
// 2. Demonstrate var, let and const. 
// 3. Create global, function and block-scoped variables. 
// 4. Demonstrate lexical scope using nested functions. 
// 5. Display the results using console.log(). 


// 1. Create variables to store the canteen name, food item, price and quantity. 
var canteenName = "RGUKT_Canteen";
var item = "Curry puff";
var price = 20;
var quantity= 200;


// 2. Demonstrate var, let and const. 
// Demonstrate var, let and const

var canteen1 = "Campus Canteen";

let cartItems = 5;

const gstRate = 5;

console.log(canteen1);
console.log(cartItems);
console.log(gstRate);


// 3. Create global, function and block-scoped variables. 
const canteen_Name = "RGUKT_Canteen"; 
function displayCanteen() { 
console.log(canteen_Name); 
} 



// 3. Create global, function and block-scoped variables. 
// Global variable
var a = 10;

function display() {

    // Function-scoped variable
    var b = 20;

    if (true) {

        // Block-scoped variable
        let c = 30;

        console.log("Block Variable:", c);
    }

    console.log("Global Variable:", a);
    console.log("Function Variable:", b);
}

display();

// 4. Demonstrate lexical scope using nested functions. 
function outer() {
    let a = 10;

    function inner() {
        let b = 20;

        console.log("Outer variable:", a);
        console.log("Inner variable:", b);
    }

    inner();
}

outer();