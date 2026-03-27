// ============================================================================
// PROCEDURAL PROGRAMMING APPROACH
// Simple Shopping Cart System using procedural programming
// ============================================================================

// Global variables to store cart data (not ideal, but part of procedural style)
let cart = [];
let totalPrice = 0;

/**
 * Add an item to the cart
 * @param {string} name - Item name
 * @param {number} quantity - Item quantity
 * @param {number} price - Item price per unit
 */
function addItem(name, quantity, price) {
  // Check if item already exists
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    // Update quantity if item exists
    existingItem.quantity += quantity;
    existingItem.subtotal = existingItem.quantity * existingItem.price;
  } else {
    // Add new item to cart
    cart.push({
      name: name,
      quantity: quantity,
      price: price,
      subtotal: quantity * price
    });
  }
  
  updateTotal();
  console.log(`Added ${quantity}x ${name} to cart`);
}

/**
 * View all items in the cart and display total
 */
function viewCart() {
  if (cart.length === 0) {
    console.log("Cart is empty");
    return;
  }
  
  console.log("=== CART CONTENTS ===");
  cart.forEach(item => {
    console.log(`${item.name} (x${item.quantity}) - ${item.subtotal.toFixed(2)} TND`);
  });
  console.log("====================");
  console.log(`Total: ${totalPrice.toFixed(2)} TND`);
}

/**
 * Remove an item from the cart by name
 * @param {string} name - Item name to remove
 */
function removeItem(name) {
  const index = cart.findIndex(item => item.name === name);
  
  if (index > -1) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    updateTotal();
    console.log(`Removed ${removedItem.name} from cart`);
  } else {
    console.log(`Item "${name}" not found in cart`);
  }
}

/**
 * Clear all items from the cart
 */
function clearCart() {
  cart = [];
  totalPrice = 0;
  console.log("Cart cleared");
}

/**
 * Update the total price of items in cart
 * Helper function called after each modification
 */
function updateTotal() {
  totalPrice = cart.reduce((sum, item) => sum + item.subtotal, 0);
}

/**
 * Get the current total (helper function for testing)
 * @returns {number} Total price
 */
function getTotal() {
  return totalPrice;
}

/**
 * Get number of items in cart (helper function for testing)
 * @returns {number} Number of items
 */
function getItemCount() {
  return cart.length;
}

// Example usage:
console.log("=== Procedural Shopping Cart System ===\n");

addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();

console.log("\n--- After removing Apple ---\n");
removeItem("Apple");
viewCart();

console.log("\n--- Adding more items ---\n");
addItem("Banana", 5, 0.8);
viewCart();

console.log("\n--- Clearing cart ---\n");
clearCart();
viewCart();
