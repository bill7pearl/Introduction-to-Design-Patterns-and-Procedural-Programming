# Shopping Cart System: Procedural vs. Design Pattern

## Project Overview

This project demonstrates the evolution of a shopping cart system from procedural programming to a design pattern-based approach. It serves as a practical exercise in understanding code structure, maintainability, and scalability.

## Project Structure

```
.
├── procedural/
│   └── shoppingCart.js          # Procedural implementation
├── refactored/
│   └── shoppingCart.js          # Module Pattern implementation
├── REFLECTION.md                 # Reflection report (200-300 words)
└── README.md                     # This file
```

## Part 1: Procedural Implementation

**Location**: `procedural/shoppingCart.js`

### Features
- Global variables for cart management
- Simple function-based operations
- Direct global scope manipulation

### Functionality
```javascript
addItem("Apple", 2, 1.5)          // Add item to cart
viewCart()                        // Display cart and total
removeItem("Apple")               // Remove item by name
clearCart()                       // Clear all items
getTotal()                        // Get current total
getItemCount()                    // Get number of items
```

### Running the Code
```bash
node procedural/shoppingCart.js
```

### Characteristics
✓ Simple to understand for beginners
✓ Quick to implement
✗ Global scope pollution
✗ Vulnerable to accidental modifications
✗ Difficult to test
✗ Poor scalability

## Part 2: Refactored Implementation (Module Pattern)

**Location**: `refactored/shoppingCart.js`

### Features
- Encapsulated state within closures
- Private and public methods separation
- Enhanced data protection and validation

### Functionality
```javascript
ShoppingCart.addItem(name, quantity, price)     // Add item with validation
ShoppingCart.viewCart()                         // Display formatted cart
ShoppingCart.removeItem(name)                   // Remove item safely
ShoppingCart.clearCart()                        // Clear all items
ShoppingCart.getTotal()                         // Get total (read-only)
ShoppingCart.getItemCount()                     // Get item count
ShoppingCart.updateQuantity(name, quantity)     // Update item quantity
ShoppingCart.getItem(name)                      // Get specific item
ShoppingCart.getItems()                         // Get all items (copy)
```

### Running the Code
```bash
node refactored/shoppingCart.js
```

### Characteristics
✓ Encapsulated state (no global pollution)
✓ Data protection (copies returned, not references)
✓ Input validation and error handling
✓ Clear public interface
✓ Easier to test
✓ Scalable and maintainable
✓ Better code organization
✓ Prevents accidental modifications

## Key Differences

| Aspect | Procedural | Module Pattern |
|--------|-----------|----------------|
| **Scope** | Global variables | Encapsulated in closure |
| **Data Protection** | None | Strong (private variables) |
| **Validation** | Basic | Comprehensive with error handling |
| **Public Interface** | All functions exposed | Only necessary methods |
| **State Integrity** | Vulnerable | Protected |
| **Testing** | Difficult (global deps) | Easy (isolated module) |
| **Reusability** | Limited | High (self-contained) |
| **Lines of Code** | ~90 | ~180 (with validation & docs) |

## Usage Examples

### Procedural Approach
```javascript
// Global scope pollution
addItem("Apple", 2, 1.5);
viewCart();

// Direct access possible (dangerous)
cart.push({ name: "Banana", quantity: 1, price: 0.5, subtotal: 0.5 });
totalPrice = 999;  // Can be changed anywhere!
```

### Module Pattern Approach
```javascript
// Clean namespaced approach
ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.viewCart();

// Private state cannot be directly accessed
// ShoppingCart.cart = []  // ✗ Doesn't work - cart is private
// ShoppingCart.totalPrice = 999  // ✗ Doesn't work - totalPrice is private

// Safe access through public methods
let total = ShoppingCart.getTotal();
let items = ShoppingCart.getItems();  // Returns copy, not reference
```

## Design Pattern: Module Pattern

The Module Pattern is a JavaScript idiom that uses **Immediately Invoked Function Expressions (IIFE)** to create private and public scopes:

```javascript
const ModuleName = (function() {
  // Private variables
  let privateVar = "hidden";
  
  // Private function
  function privateFunc() { }
  
  // Return public interface
  return {
    publicMethod: function() { }
  };
})();
```

### Benefits of Module Pattern
1. **Encapsulation**: Private data is inaccessible from outside
2. **Namespace Management**: Avoids global scope pollution
3. **Data Protection**: Only expose what's necessary
4. **Testability**: Isolated functionality is easier to unit test
5. **Maintainability**: Clear interface and hidden implementation

## Reflection Report

See [REFLECTION.md](REFLECTION.md) for a detailed 300-word reflection on:
- Challenges faced during refactoring
- How the design pattern improved the code
- When to choose design patterns over procedural code

## Running Both Implementations

Compare the outputs side-by-side:

```bash
echo "=== Procedural Version ===" && node procedural/shoppingCart.js
echo -e "\n\n=== Module Pattern Version ===" && node refactored/shoppingCart.js
```

## Learning Outcomes

After studying this project, you should understand:

1. ✓ How to implement basic procedural code in JavaScript
2. ✓ Limitations of procedural programming at scale
3. ✓ Module Pattern for encapsulation
4. ✓ Benefits of proper code organization
5. ✓ When to apply design patterns
6. ✓ How closures enable data privacy
7. ✓ Best practices for API design

## Further Improvements

The refactored code could be further enhanced with:
- Singleton Pattern (if only one cart instance is needed globally)
- Observer Pattern (notify listeners when cart changes)
- Discount/Tax calculation features
- Persistence (localStorage or database)
- Unit tests using Jest or Mocha

## Author Notes

This project demonstrates that while procedural programming is simple and straightforward, real-world applications benefit significantly from structured design patterns. The Module Pattern shows how closures and encapsulation create more robust, maintainable code.

---

**Exercise completed**: Shopping Cart System - Procedural to Module Pattern Refactoring
