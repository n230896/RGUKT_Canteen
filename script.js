// 1. Create variables to store canteen details
var canteenName = "RGUKT_Canteen";
var item = "Curry Puff";
var price = 20;
var quantity = 200;
// 2. Demonstrate var, let and const
var canteen1 = "Campus Canteen";
let cartItems = 5;
const gstRate = 5;
console.log("Var:", canteen1);
console.log("Let:", cartItems);
console.log("Const:", gstRate);
// 3. Create global, function and block-scoped variables
var a = 10;  // Global variable
function display() {

    var b = 20;  // Function-scoped variable

    if (true) {
        let c = 30;  // Block-scoped variable

        console.log("Block Variable:", c);
    }

    console.log("Global Variable:", a);
    console.log("Function Variable:", b);
}

display();
// 4. Demonstrate lexical scope using nested functions

console.log("----- Activity 4 -----");

function outer() {

    let x = 100;

    function inner() {
        let y = 200;

        console.log("Outer Variable:", x);
        console.log("Inner Variable:", y);
    }

    inner();
}

outer();
// 5. Display results using console.log()
console.log("Canteen Name:", canteenName);
console.log("Food Item:", item);
console.log("Price:", price);
console.log("Quantity:", quantity);
console.log("Total Amount:", price * quantity);
// 1. Function Declaration - Calculate Total Price

function calculateTotal(price, quantity) {
    return price * quantity;
}

function executeDeclaration() {
    let total = calculateTotal(20, 3);

    document.getElementById("totalOutput").innerHTML =
        "Total Price = ₹" + total;
}


// 2. Function Expression - Calculate GST

const calculateGST = function(amount) {
    return amount * 0.05;
};

function executeExpression() {
    let gst = calculateGST(100);

    document.getElementById("gstOutput").innerHTML =
        "GST Amount = ₹" + gst;
}

// 3. Arrow Function - Calculate Discount

const calculateDiscount = (amount) => amount * 0.10;

function executeArrow() {
    let discount = calculateDiscount(200);

    document.getElementById("discountOutput").innerHTML =
        "Discount = ₹" + discount;
}


// 4. Anonymous Function - Event Callback

document.getElementById("addBtn").addEventListener("click", function() {

    document.getElementById("cartOutput").innerHTML =
        "Curry Puff added to cart successfully!";

    alert("Food item added to cart!");
});


// 5. IIFE - Initialize Application

function executeIIFE() {

    (function() {
        document.getElementById("iifeOutput").innerHTML =
            "RGUKT Canteen Application Initialized!";
    })();

}


// 6. With and Without Parameters

function addToCart(item, quantity) {
    return item + " - Quantity: " + quantity;
}

function welcome() {
    return "Welcome to RGUKT Canteen!";
}

function executeParameters() {

    let result1 = addToCart("Biryani", 2);
    let result2 = welcome();

    document.getElementById("parameterOutput").innerHTML =
        result1 + "<br>" + result2;
}


// 7. With and Without Return Values

function calculateBill(price, quantity) {
    return price * quantity;
}

function showMessage() {
    console.log("Order placed successfully!");
}

function executeReturn() {

    let bill = calculateBill(50, 2);

    showMessage();

    document.getElementById("returnOutput").innerHTML =
        "Final Bill = ₹" + bill +
        "<br>Order placed successfully!";
}



// 1. Function Declaration
function executeDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let total = calculateTotal(20, 3);

    document.getElementById("declarationOutput").innerHTML =
        "Total Price: ₹" + total;
}


// 2. Function Expression
function executeExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let gst = calculateGST(100);

    document.getElementById("expressionOutput").innerHTML =
        "GST Amount: ₹" + gst;
}


// 3. Arrow Function
function executeArrow() {
    const calculateDiscount = (amount) => amount * 0.10;

    let discount = calculateDiscount(200);

    document.getElementById("arrowOutput").innerHTML =
        "Discount: ₹" + discount;
}


// 4. Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function() {

    document.getElementById("anonymousOutput").innerHTML =
        "Your order button was clicked successfully!";

    alert("Item added to canteen cart!");
});


// 5. IIFE
function executeIIFE() {

    (function() {

        document.getElementById("iifeOutput").innerHTML =
            "RGUKT Canteen Application Initialized!";

    })();

}


function exploreVariables() {
    let message = "Global, Function and Block Scope demonstrated!";

    document.getElementById("scopeOutput").innerHTML = message;

    console.log(message);
}
// 1. Add Food to Cart

function addToCart(item) {
    document.getElementById("cartMessage").innerHTML =
        item + " added to cart successfully!";

    alert(item + " added to cart!");
}


// 2. Click and Double Click Events

document.getElementById("clickBtn").addEventListener("click", function() {
    document.getElementById("clickOutput").innerHTML =
        "Button clicked once!";
});

document.getElementById("dblClickBtn").addEventListener("dblclick", function() {
    document.getElementById("clickOutput").innerHTML =
        "Button double clicked!";
});


// 3. Mouseover and Mouseout Events

let mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("mouseover", function() {
    mouseBox.style.backgroundColor = "purple";
    mouseBox.style.color = "white";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.style.backgroundColor = "#E6D5F7";
    mouseBox.style.color = "black";
});

function testMouseEvents() {
    alert("Move your mouse over the Mouse Events box!");
}


// 4. Search using Input and Keyup

let searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", function() {
    document.getElementById("searchOutput").innerHTML =
        "Searching for: " + searchBox.value;
});

searchBox.addEventListener("keyup", function() {
    console.log("Key released:", searchBox.value);
});


// 5. Order Form using Submit, Focus and Blur

let studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {
    studentName.style.backgroundColor = "#E6D5F7";
});

studentName.addEventListener("blur", function() {
    studentName.style.backgroundColor = "white";
});

document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = studentName.value;
    let item = document.getElementById("foodItem").value;
    let quantity = document.getElementById("foodQuantity").value;

    document.getElementById("formOutput").innerHTML =
        "Thank you " + name +
        "! Your order is " + quantity + " " + item + ".";

    alert("Order placed successfully!");
});

function testFormEvents() {
    alert("Click the Student Name box to test Focus and click outside to test Blur.");
    studentName.focus();
}


// 6. Keyboard Keydown Event

let keyboardBox = document.getElementById("keyboardBox");

keyboardBox.addEventListener("keydown", function(event) {
    document.getElementById("keyboardOutput").innerHTML =
        "Key Pressed: " + event.key;

    console.log("Key pressed:", event.key);
});

function testKeyboardEvents() {
    keyboardBox.focus();
}


// 1. Inline Event Handling
// Implemented directly in HTML using onclick.


// 2. DOM Event Properties

let domButton = document.getElementById("domButton");

domButton.onclick = function() {
    document.getElementById("domOutput").innerHTML =
        "DOM Event Property Executed!";
};


// 3. addEventListener()

let eventButton = document.getElementById("eventButton");

function showEvent() {
    document.getElementById("eventOutput").innerHTML =
        "Event Listener Added Successfully!";
}

eventButton.addEventListener("click", showEvent);


// 4. removeEventListener()

document.getElementById("removeButton").onclick = function() {

    eventButton.removeEventListener("click", showEvent);

    document.getElementById("eventOutput").innerHTML =
        "Event Listener Removed!";
};


// 5. Auto Add to Cart using click()

function autoAddToCart() {

    document.getElementById("foodButton").click();

}

document.getElementById("foodButton").onclick = function() {

    document.getElementById("autoOutput").innerHTML =
        "Curry Puff Automatically Added to Cart!";

};
function generateCartEvent() {
    let cartEvent = new Event("cartUpdate");
    document.dispatchEvent(cartEvent);
}
document.addEventListener("cartUpdate", function() {
    document.getElementById("customOutput").innerHTML =
        "Shopping Cart Updated Successfully!";
});
function placeCanteenOrder() {

    let orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            item: "Veg Biryani",
            quantity: 2
        }
    });

    document.dispatchEvent(orderEvent);

}
document.addEventListener("orderPlaced", function(event) {

    let item = event.detail.item;
    let quantity = event.detail.quantity;

    document.getElementById("orderOutput").innerHTML =
        "Order Placed: " + item +
        "<br>Quantity: " + quantity;

    alert("Your order has been placed successfully!");

});
function showAlert() {
    alert("Your order has been placed successfully!");
}
function confirmOrder() {
    let choice = confirm("Do you want to confirm your food order?");

    if (choice == true) {
        document.getElementById("confirmOutput").innerHTML =
            "Your order is confirmed!";
        alert("Order Confirmed Successfully!");
    }
    else {
        document.getElementById("confirmOutput").innerHTML =
            "Your order was cancelled.";
    }
}
function enterCustomerName() {
    let customerName = prompt("Please enter your name:");

    if (customerName != null && customerName.trim() != "") {
        document.getElementById("customerOutput").innerHTML =
            "Welcome to RGUKT Canteen, " + customerName + "!";
    }
    else {
        document.getElementById("customerOutput").innerHTML =
            "You did not enter a name.";
    }
}
function calculateFinalBill() {

    let price = Number(document.getElementById("billFood").value);
    let quantity = Number(document.getElementById("billQuantity").value);

    if (quantity < 1 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity!");
        return;
    }

    let subtotal = price * quantity;

    // GST = 5%
    let gst = subtotal * 0.05;

    // Discount = 10%
    let discount = subtotal * 0.10;

    // Final Bill
    let total = subtotal + gst - discount;

    document.getElementById("billItem").innerHTML =
        "Food Price: ₹" + price + " × " + quantity;

    document.getElementById("billSubtotal").innerHTML =
        "Subtotal: ₹" + subtotal.toFixed(2);

    document.getElementById("billGST").innerHTML =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("billDiscount").innerHTML =
        "Discount (10%): -₹" + discount.toFixed(2);

    document.getElementById("finalAmount").innerHTML =
        "Final Amount: ₹" + total.toFixed(2);
}
