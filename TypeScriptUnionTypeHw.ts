//  Create a TypeScript program to handle different payment methods using a Union Type.
// - Create a function that accepts only specific payment methods.
// - Create a type alias called PaymentMethod that allows only "UPI", "CreditCard", or "PayPal".
// - Write a function makePayment that takes a parameter of type PaymentMethod and prints which payment
//   method is chosen.
// - Call the function with "UPI" and "CreditCard" as arguments.


// Make this file a module so makePayment doesn't clash with other files
export {}

// Create type alias 'PaymentMethod'
type PaymentMethod = "UPI" | "CreditCard" | "PayPal"

// Function that accepts only specific payment methods
function makePayment(method: PaymentMethod): void {
    switch (method) {
        case "UPI":
            console.log("Payment is made using UPI")
            break
        case "CreditCard":
            console.log("Payment is made using Credit Card")
            break
        case "PayPal":
            console.log("Payment is made using PayPal")
            break
    }
}

makePayment("UPI")
makePayment("CreditCard")
// makePayment("Cash") // Error: Argument of type '"Cash"' is not assignable to parameter of type 'PaymentMethod'


/* Output:
Payment is made using UPI
Payment is made using Credit Card */