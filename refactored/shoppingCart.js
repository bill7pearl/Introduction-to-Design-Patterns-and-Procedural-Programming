// ============================================================================
// MODULE PATTERN REFACTORED VERSION
// Shopping Cart System using Module Pattern for encapsulation
// ============================================================================

/**
 * ShoppingCart Module
 * Uses Module Pattern to encapsulate state and expose only necessary methods
 * Benefits:
 * - Prevents global scope pollution
 * - Encapsulates private state
 * - Provides clear public interface
 * - More maintainable and testable
 */
const ShoppingCart = (function() {
  // Private variables - only accessible within this module
  let cart = [];
  let totalPrice = 0;

  // Private helper function
  function updateTotal() {
    totalPrice = cart.reduce((sum, item) => sum + item.subtotal, 0);
  }

  // Private function to validate input
  function validateItem(name, quantity, price) {
    if (!name || name.trim() === "") {
      throw new Error("Item name is required");
    }
    if (quantity <= 0) {
      throw new Error("Quantity must be greater than 0");
    }
    if (price <= 0) {
      throw new Error("Price must be greater than 0");
    }
  }

  // Public interface - return object with public methods
  return {
    /**
     * Add an item to the cart
     * @param {string} name - Item name
     * @param {number} quantity - Item quantity
     * @param {number} price - Item price per unit
     */
    addItem: function(name, quantity, price) {
      try {
        validateItem(name, quantity, price);
        
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
          existingItem.quantity += quantity;
          existingItem.subtotal = existingItem.quantity * existingItem.price;
        } else {
          cart.push({
            name: name,
            quantity: quantity,
            price: price,
            subtotal: quantity * price
          });
        }
        
        updateTotal();
        console.log(`✓ Added ${quantity}x ${name} to cart`);
      } catch (error) {
        console.error(`✗ Error adding item: ${error.message}`);
      }
    },

    /**
     * View all items in the cart
     */
    viewCart: function() {
      if (cart.length === 0) {
        console.log("Your cart is empty");
        return;
      }
      
      console.log("\n╔════════════════════════════════╗");
      console.log("║      SHOPPING CART CONTENTS    ║");
      console.log("╚════════════════════════════════╝");
      
      cart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} (x${item.quantity}) - ${item.subtotal.toFixed(2)} TND`);
      });
      
      console.log("────────────────────────────────");
      console.log(`Total: ${totalPrice.toFixed(2)} TND\n`);
    },

    /**
     * Remove an item from the cart by name
     * @param {string} name - Item name to remove
     */
    removeItem: function(name) {
      const index = cart.findIndex(item => item.name === name);
      
      if (index > -1) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        updateTotal();
        console.log(`✓ Removed ${removedItem.name} from cart`);
      } else {
        console.error(`✗ Item "${name}" not found in cart`);
      }
    },

    /**
     * Clear all items from the cart
     */
    clearCart: function() {
      cart = [];
      totalPrice = 0;
      console.log("✓ Cart cleared");
    },

    /**
     * Get the current total price (read-only access)
     * @returns {number} Total price
     */
    getTotal: function() {
      return totalPrice;
    },

    /**
     * Get number of items in cart (read-only access)
     * @returns {number} Number of items
     */
    getItemCount: function() {
      return cart.length;
    },

    /**
     * Get a copy of cart items (prevents external modification)
     * @returns {array} Copy of cart items
     */
    getItems: function() {
      return JSON.parse(JSON.stringify(cart));
    },

    /**
     * Update quantity of an existing item
     * @param {string} name - Item name
     * @param {number} newQuantity - New quantity
     */
    updateQuantity: function(name, newQuantity) {
      try {
        if (newQuantity <= 0) {
          throw new Error("Quantity must be greater than 0");
        }
        
        const item = cart.find(item => item.name === name);
        
        if (item) {
          item.quantity = newQuantity;
          item.subtotal = item.quantity * item.price;
          updateTotal();
          console.log(`✓ Updated ${name} quantity to ${newQuantity}`);
        } else {
          console.error(`✗ Item "${name}" not found`);
        }
      } catch (error) {
        console.error(`✗ Error updating quantity: ${error.message}`);
      }
    },

    /**
     * Get details of a specific item
     * @param {string} name - Item name
     * @returns {object} Item details or null
     */
    getItem: function(name) {
      const item = cart.find(item => item.name === name);
      return item ? JSON.parse(JSON.stringify(item)) : null;
    }
  };
})();

// ============================================================================
// EXAMPLE USAGE
// ============================================================================

console.log("=== Module Pattern Shopping Cart System ===\n");

ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
ShoppingCart.viewCart();

console.log("--- Removing Apple ---");
ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();

console.log("--- Adding more items ---");
ShoppingCart.addItem("Banana", 5, 0.8);
ShoppingCart.addItem("Grape", 1, 4.5);
ShoppingCart.viewCart();

console.log("--- Updating Orange quantity to 5 ---");
ShoppingCart.updateQuantity("Orange", 5);
ShoppingCart.viewCart();

console.log(`\nCart Summary: ${ShoppingCart.getItemCount()} items for ${ShoppingCart.getTotal().toFixed(2)} TND`);

console.log("\n--- Clearing cart ---");
ShoppingCart.clearCart();
ShoppingCart.viewCart();

// Test error handling
console.log("--- Testing Error Handling ---");
ShoppingCart.addItem("", 1, 5);  // Empty name
ShoppingCart.addItem("Product", -2, 5);  // Negative quantity
ShoppingCart.addItem("Product", 1, -5);  // Negative price
