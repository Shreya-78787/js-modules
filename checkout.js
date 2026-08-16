// checkout function
import { isCartEmpty } from "./cart.js";
import { printReceipt } from "./receipt.js";
function checkout(cart) {
    if (isCartEmpty(cart)) {
        console.log("Cart is empty!");
        return;
    }

    console.log("Starting checkout...");

    printReceipt(cart);

    console.log("Payment successful!");
}

export { checkout }; 